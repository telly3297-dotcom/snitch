import { prisma } from "@/lib/prisma";

export default async function AdminSectionsPage() {
  const sections = await prisma.section.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold uppercase tracking-widest">Category Sections</h1>
        <button className="bg-black text-white px-6 py-2 uppercase tracking-widest text-sm font-semibold hover:bg-gray-800 transition-colors">
          Add Section
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-sm font-semibold text-gray-900">Title</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-900">Link</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-900">Status</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {sections.map((section: { id: string, title: string, link: string, isActive: boolean }) => (
              <tr key={section.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                  {section.title}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{section.link}</td>
                <td className="px-6 py-4 text-sm">
                   <span
                    className={`px-2 py-1 rounded-full text-xs font-medium uppercase tracking-wider ${
                      section.isActive
                        ? "bg-green-100 text-green-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {section.isActive ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <button className="text-blue-600 hover:underline mr-4">Edit</button>
                  <button className="text-red-600 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
            {sections.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                  No sections found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}