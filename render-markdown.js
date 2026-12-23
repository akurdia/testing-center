(function () {
  var doc = document.getElementById("doc");
  if (!doc) return;
  var source = doc.getAttribute("data-src");
  if (!source) return;

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function safeUrl(url) {
    var u = url.trim().replace(/&amp;/g, "&");
    if (/^(https?:|mailto:)/i.test(u)) return u;
    if (/^[a-z][a-z0-9+.-]*:/i.test(u)) return "";
    if (u.indexOf("//") === 0) return "";
    return u;
  }

  function inline(s) {
    s = escapeHtml(s);
    s = s.replace(/\\([\\`*_{}\[\]()#+\-.!])/g, "$1");
    s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
    s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, function (_, text, url) {
      var href = safeUrl(url);
      if (!href) return text;
      return '<a href="' + href.replace(/"/g, "%22") + '">' + text + "</a>";
    });
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>");
    return s;
  }

  function splitRow(line) {
    var trimmed = line.trim().replace(/^\|/, "").replace(/\|$/, "");
    return trimmed.split("|").map(function (cell) { return cell.trim(); });
  }

  function isSeparator(line) {
    return /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
  }

  function isTableRow(line) {
    return /^\s*\|/.test(line);
  }

  function nextContent(lines, i) {
    while (i < lines.length && !lines[i].trim()) i++;
    return i;
  }

  function render(md) {
    md = md.replace(/<!--[\s\S]*?-->/g, "");
    var lines = md.replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n");
    var html = [];
    var i = 0;
    while (i < lines.length) {
      var line = lines[i];
      if (!line.trim()) { i++; continue; }
      if (/^```/.test(line)) {
        var code = [];
        i++;
        while (i < lines.length && !/^```/.test(lines[i])) { code.push(escapeHtml(lines[i])); i++; }
        i++;
        html.push("<pre><code>" + code.join("\n") + "</code></pre>");
        continue;
      }
      var heading = /^(#{1,3})\s+(.*)$/.exec(line);
      if (heading) {
        var level = heading[1].length;
        html.push("<h" + level + ">" + inline(heading[2]) + "</h" + level + ">");
        i++;
        continue;
      }
      if (/^---+$/.test(line.trim()) || /^\*\*\*+$/.test(line.trim())) {
        html.push("<hr>");
        i++;
        continue;
      }
      if (isTableRow(line) && i + 1 < lines.length && isSeparator(lines[i + 1])) {
        var headers = splitRow(line);
        i += 2;
        var rows = [];
        while (i < lines.length && isTableRow(lines[i])) {
          rows.push(splitRow(lines[i]));
          i++;
        }
        var table = ['<div class="tbl"><table><thead><tr>'];
        headers.forEach(function (cell) { table.push("<th>" + inline(cell) + "</th>"); });
        table.push("</tr></thead><tbody>");
        rows.forEach(function (row) {
          table.push("<tr>");
          headers.forEach(function (_, index) {
            table.push("<td>" + inline(row[index] || "") + "</td>");
          });
          table.push("</tr>");
        });
        table.push("</tbody></table></div>");
        html.push(table.join(""));
        continue;
      }
      if (/^>\s?/.test(line)) {
        var quote = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) {
          quote.push(lines[i].replace(/^>\s?/, ""));
          i++;
        }
        html.push("<blockquote><p>" + inline(quote.join(" ")) + "</p></blockquote>");
        continue;
      }
      if (/^\s*[-*]\s+/.test(line)) {
        var items = [];
        while (i < lines.length) {
          if (/^\s*[-*]\s+/.test(lines[i])) {
            items.push("<li>" + inline(lines[i].replace(/^\s*[-*]\s+/, "")) + "</li>");
            i++;
            continue;
          }
          var ahead = nextContent(lines, i);
          if (ahead > i && ahead < lines.length && /^\s*[-*]\s+/.test(lines[ahead])) {
            i = ahead;
            continue;
          }
          break;
        }
        html.push("<ul>" + items.join("") + "</ul>");
        continue;
      }
      if (/^\s*\d+\.\s+/.test(line)) {
        var ordered = [];
        while (i < lines.length) {
          if (/^\s*\d+\.\s+/.test(lines[i])) {
            ordered.push("<li>" + inline(lines[i].replace(/^\s*\d+\.\s+/, "")) + "</li>");
            i++;
            continue;
          }
          var next = nextContent(lines, i);
          if (next > i && next < lines.length && /^\s*\d+\.\s+/.test(lines[next])) {
            i = next;
            continue;
          }
          break;
        }
        html.push("<ol>" + ordered.join("") + "</ol>");
        continue;
      }
      var para = [];
      while (i < lines.length && lines[i].trim() && !/^(#{1,3}\s|```|>\s?|\s*[-*]\s+|\s*\d+\.\s+|---+$|\*\*\*+$)/.test(lines[i]) && !(isTableRow(lines[i]) && i + 1 < lines.length && isSeparator(lines[i + 1]))) {
        para.push(lines[i].trim());
        i++;
      }
      html.push("<p>" + inline(para.join(" ")) + "</p>");
    }
    return html.join("\n");
  }

  function showMissing() {
    var name = escapeHtml(source);
    doc.innerHTML = '<div class="missing"><p>Write and read this page in <a href="' + name + '">' + name + '</a>.</p><p>This page shows a formatted copy of that file. If you opened this HTML file directly, the browser cannot load the markdown beside it, so use the markdown file itself.</p></div>';
  }

  fetch(source, { cache: "no-store" })
    .then(function (res) {
      if (!res.ok) throw new Error(String(res.status));
      return res.text();
    })
    .then(function (text) {
      doc.innerHTML = render(text);
    })
    .catch(showMissing);
})();
