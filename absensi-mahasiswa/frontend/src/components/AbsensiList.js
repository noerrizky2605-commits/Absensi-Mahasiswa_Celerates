import React from "react";
import { Link } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";

const AbsensiList = ({ data, onDelete }) => {
  const getStatusBadge = (status) => {
    const statusStyles = {
      Hadir: "bg-green-100 text-green-800 border-green-200",
      Izin: "bg-yellow-100 text-yellow-800 border-yellow-200",
      Sakit: "bg-orange-100 text-orange-800 border-orange-200",
      Alpha: "bg-red-100 text-red-800 border-red-200",
    };
    return statusStyles[status] || "bg-gray-100 text-gray-800";
  };

  const formatDate = (dateString) => {
    const options = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    };
    return new Date(dateString).toLocaleDateString("id-ID", options);
  };

  if (!data || data.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-6xl mb-4">📋</div>
        <h3 className="text-xl font-semibold text-gray-600 mb-2">
          Belum ada data absensi
        </h3>
        <p className="text-gray-500 mb-6">
          Mulai tambahkan data absensi mahasiswa
        </p>
        <Link
          to="/tambah"
          className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Tambah Absensi Pertama
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      {/* Desktop Table */}
      <table className="hidden md:table w-full">
        <thead>
          <tr className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
            <th className="px-6 py-4 text-left rounded-tl-lg">No</th>
            <th className="px-6 py-4 text-left">Nama</th>
            <th className="px-6 py-4 text-left">NIM</th>
            <th className="px-6 py-4 text-left">Tanggal</th>
            <th className="px-6 py-4 text-center">Status</th>
            <th className="px-6 py-4 text-left">Keterangan</th>
            <th className="px-6 py-4 text-center rounded-tr-lg">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {data.map((item, index) => (
            <tr key={item.id} className="hover:bg-blue-50 transition-colors">
              <td className="px-6 py-4 font-medium text-gray-600">
                {index + 1}
              </td>
              <td className="px-6 py-4">
                <p className="font-semibold text-gray-800">{item.nama}</p>
              </td>
              <td className="px-6 py-4 text-gray-600">{item.nim}</td>
              <td className="px-6 py-4 text-gray-600">
                {formatDate(item.tanggal)}
              </td>
              <td className="px-6 py-4 text-center">
                <span
                  className={`inline-flex px-3 py-1 rounded-full text-sm font-medium border ${getStatusBadge(
                    item.status
                  )}`}
                >
                  {item.status}
                </span>
              </td>
              <td className="px-6 py-4 text-gray-500 max-w-xs truncate">
                {item.keterangan || "-"}
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center justify-center space-x-2">
                  <Link
                    to={`/edit/${item.id}`}
                    className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                    title="Edit"
                  >
                    <FaEdit size={18} />
                  </Link>
                  <button
                    onClick={() => onDelete(item)}
                    className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                    title="Hapus"
                  >
                    <FaTrash size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        {data.map((item, index) => (
          <div
            key={item.id}
            className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-semibold text-gray-800 text-lg">
                  {item.nama}
                </p>
                <p className="text-sm text-gray-500">NIM: {item.nim}</p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusBadge(
                  item.status
                )}`}
              >
                {item.status}
              </span>
            </div>
            <div className="text-sm text-gray-600 mb-3">
              <p>📅 {formatDate(item.tanggal)}</p>
              {item.keterangan && <p className="mt-1">📝 {item.keterangan}</p>}
            </div>
            <div className="flex items-center justify-end space-x-2 pt-3 border-t">
              <Link
                to={`/edit/${item.id}`}
                className="flex items-center px-4 py-2 text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
              >
                <FaEdit className="mr-1" />
                Edit
              </Link>
              <button
                onClick={() => onDelete(item)}
                className="flex items-center px-4 py-2 text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
              >
                <FaTrash className="mr-1" />
                Hapus
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AbsensiList;
