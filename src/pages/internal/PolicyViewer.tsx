import { useParams, Link } from "react-router-dom";
import { POLICIES } from "@/data/policies";
import { PageContainer } from "@/components/layout/PageContainer";
import { ArrowLeft, FileText, Shield, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/common/SEO";

export function PolicyViewer() {
  const { policyId } = useParams();
  const policy = POLICIES[policyId || ""];

  if (!policy) {
    return (
      <PageContainer>
        <SEO
          title="Policy Not Found"
          description="The requested policy could not be found."
          noindex={true}
        />
        <div className="min-h-screen bg-slate-50 pt-24 pb-12 flex items-center justify-center">
          <div className="text-center max-w-md mx-auto p-8 bg-white rounded-3xl shadow-sm border border-slate-200">
            <AlertCircle className="h-12 w-12 text-amber-500 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-brand-dark mb-2">
              Policy Not Found
            </h2>
            <p className="text-slate-500 mb-6">
              The policy document you requested could not be found or has been
              moved.
            </p>
            <Button asChild>
              <Link to="/internal">Return to Intranet</Link>
            </Button>
          </div>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <div className="min-h-screen bg-slate-50 pt-24 pb-12">
        <div className="container max-w-4xl mx-auto">
          <SEO
            title={policy.title}
            description={`Internal policy document for ${policy.category}.`}
          />
          {/* Header */}
          <div className="mb-8">
            <Link
              to="/internal"
              className="inline-flex items-center text-sm text-slate-500 hover:text-brand-dark transition-colors mb-6"
            >
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back to Policy Centre
            </Link>
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center space-x-2 text-brand-gold text-sm font-bold uppercase tracking-wider mb-2">
                  <Shield className="h-4 w-4" />
                  <span>{policy.category} Policy</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-serif font-bold text-brand-dark">
                  {policy.title}
                </h1>
              </div>
              <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm hidden sm:block">
                <FileText className="h-8 w-8 text-slate-400" />
              </div>
            </div>
          </div>

          {/* Document Viewer */}
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-8 md:p-12 prose prose-slate max-w-none prose-headings:font-serif prose-headings:text-brand-dark prose-a:text-brand-gold hover:prose-a:text-brand-dark prose-strong:text-brand-dark">
              <MarkdownRenderer content={policy.content} />
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}

// Simple Custom Markdown Renderer
function MarkdownRenderer({ content }: { content: string }) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let tableBuffer: string[] = [];
  let inTable = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Table Handling
    if (line.trim().startsWith("|")) {
      inTable = true;
      tableBuffer.push(line);
      continue;
    } else if (inTable) {
      // Process buffered table
      elements.push(renderTable(tableBuffer, `table-${i}`));
      tableBuffer = [];
      inTable = false;
    }

    // Headers
    if (line.startsWith("# ")) {
      elements.push(
        <h1
          key={i}
          className="text-3xl font-bold mb-6 mt-8 pb-4 border-b border-slate-100"
        >
          {parseInline(line.substring(2))}
        </h1>,
      );
    } else if (line.startsWith("## ")) {
      elements.push(
        <h2 key={i} className="text-2xl font-bold mb-4 mt-8 text-brand-dark">
          {parseInline(line.substring(3))}
        </h2>,
      );
    } else if (line.startsWith("### ")) {
      elements.push(
        <h3 key={i} className="text-lg font-bold mb-3 mt-6 text-slate-700">
          {parseInline(line.substring(4))}
        </h3>,
      );
    }
    // Horizontal Rule
    else if (line.trim() === "---") {
      elements.push(<hr key={i} className="my-8 border-slate-200" />);
    }
    // Bullet Lists
    else if (line.trim().startsWith("- ")) {
      elements.push(
        <li key={i} className="ml-4 list-disc pl-2 mb-2 text-slate-600">
          {parseInline(line.trim().substring(2))}
        </li>,
      );
    }
    // Numbered Lists (Simple detection)
    else if (/^\d+\.\s/.test(line.trim())) {
      elements.push(
        <div key={i} className="flex gap-2 mb-2 text-slate-600">
          <span className="font-bold min-w-[1.5rem]">
            {line.trim().match(/^\d+\./)?.[0]}
          </span>
          <span>{parseInline(line.trim().replace(/^\d+\.\s/, ""))}</span>
        </div>,
      );
    }
    // Blockquote (often keyed as Note:)
    else if (line.trim().startsWith(">") || line.trim().startsWith("_Note:")) {
      elements.push(
        <div
          key={i}
          className="bg-amber-50 border-l-4 border-brand-gold p-4 my-4 text-slate-700 italic"
        >
          {parseInline(line.replace(/^>|Notice:|Note:/i, "").trim())}
        </div>,
      );
    }
    // Standard Paragraph
    else if (line.trim() !== "") {
      elements.push(
        <p key={i} className="mb-4 text-slate-600 leading-relaxed">
          {parseInline(line)}
        </p>,
      );
    }
  }

  // Flush remaining table if file ends with table
  if (inTable) {
    elements.push(renderTable(tableBuffer, "table-end"));
  }

  return <>{elements}</>;
}

function renderTable(lines: string[], key: string) {
  // Simple pipe table parser
  const rows = lines.filter((l) => l.trim() !== "" && !l.includes("---")); // Skip separator lines roughly

  if (rows.length === 0) return null;

  return (
    <div
      key={key}
      className="overflow-x-auto my-8 border border-slate-200 rounded-xl"
    >
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-slate-700 font-bold uppercase tracking-wider border-b border-slate-200">
          <tr>
            {rows[0]
              .split("|")
              .filter((c) => c.trim() !== "")
              .map((cell, idx) => (
                <th key={idx} className="px-6 py-4 whitespace-nowrap">
                  {cell.trim()}
                </th>
              ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {rows.slice(1).map((row, rIdx) => (
            <tr key={rIdx} className="hover:bg-slate-50/50">
              {row
                .split("|")
                .filter((c) => c.trim() !== "")
                .map((cell, cIdx) => (
                  <td key={cIdx} className="px-6 py-4 text-slate-600">
                    {parseInline(cell.trim())}
                  </td>
                ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function parseInline(text: string): React.ReactNode {
  // Handle Bold: **text**
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={index} className="font-bold text-slate-900">
              {part.substring(2, part.length - 2)}
            </strong>
          );
        }
        // Handle Code: `text`
        if (part.includes("`")) {
          const codeParts = part.split(/(`.*?`)/g);
          return codeParts.map((kp, ki) => {
            if (kp.startsWith("`") && kp.endsWith("`")) {
              return (
                <code
                  key={`${index}-${ki}`}
                  className="bg-slate-100 px-1 py-0.5 rounded text-brand-dark font-mono text-sm"
                >
                  {kp.substring(1, kp.length - 1)}
                </code>
              );
            }
            return kp;
          });
        }
        return part;
      })}
    </>
  );
}
