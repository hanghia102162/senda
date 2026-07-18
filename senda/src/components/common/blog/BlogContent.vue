<template>
  <article
    class="prose prose-emerald max-w-none text-[#0f4c3a] leading-relaxed font-light text-sm md:text-base space-y-8"
  >
    <!-- Đoạn mở đầu chữ to -->
    <p
      class="text-base md:text-lg text-slate-600 font-light first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:text-emerald-800"
    >
      Việc tưới nước cho sen đá thường được coi là một thử thách đối với những người mới bắt đầu.
      Không giống như các loại cây cảnh thông thường, sen đá có cơ chế lưu trữ nước đặc thù trong
      lá, khiến chúng trở nên cực kỳ nhạy cảm với việc dư thừa độ ẩm. Trong bài viết này, chúng ta
      sẽ cùng khám phá những nguyên tắc vàng để giữ cho những "viên ngọc xanh" của bạn luôn căng
      mọng và khỏe mạnh.
    </p>

    <!-- Mục 1 -->
    <div class="space-y-4">
      <h2 class="text-xl font-bold text-[#0f4c3a] tracking-wide">
        1. Quy tắc "Ngón tay cái" trong kiểm tra đất
      </h2>
      <p class="text-gray-600">
        Đừng bao giờ tưới nước theo lịch trình cố định. Thay vào đó, hãy lắng nghe nhu cầu của cây.
        Độ ẩm không khí, nhiệt độ phòng và loại chậu đều ảnh hưởng đến tốc độ khô của đất.
      </p>
    </div>

    <!-- Mẹo nhỏ box -->
    <div
      class="bg-[#f4f7f4] border border-emerald-100 rounded-2xl p-5 md:p-6 flex flex-col md:flex-row gap-5 items-center"
    >
      <div class="w-full md:w-2/5 aspect-[4/3] rounded-xl overflow-hidden bg-gray-200">
        <img
          src="https://images.unsplash.com/photo-1530266014400-df3dbbfdfccb?w=400"
          alt="Kiểm tra đất"
          class="w-full h-full object-cover"
        />
      </div>
      <div class="flex-1 space-y-3">
        <h4 class="text-xs font-bold text-emerald-800 uppercase tracking-wider">
          Mẹo nhỏ từ Garden
        </h4>
        <ul class="space-y-2 text-xs md:text-sm text-gray-600 list-none pl-0">
          <li class="flex items-start gap-2">
            ✔ <span>Luôn để đất khô hoàn toàn ít nhất 2-3 cm dưới bề mặt trước khi tưới lại.</span>
          </li>
          <li class="flex items-start gap-2">
            ✔ <span>Sử dụng tăm tre hoặc que gỗ để kiểm tra độ ẩm ở tầng sâu hơn của chậu.</span>
          </li>
        </ul>
      </div>
    </div>

    <!-- Mục 2 -->
    <div class="space-y-4">
      <h2 class="text-xl font-bold text-[#0f4c3a] tracking-wide">2. Kỹ thuật tưới "Thấm ngược"</h2>
      <p class="text-gray-600">
        Thay vì đổ nước trực tiếp lên lá (có thể gây thối tâm), hãy thử phương pháp tưới từ dưới
        lên. Đặt chậu cây vào một khay nước và để đất tự hút ẩm qua lỗ thoát nước.
      </p>

      <div class="rounded-2xl overflow-hidden aspect-[16/9] bg-gray-100 shadow-xs my-6">
        <img
          src="https://images.unsplash.com/photo-1459156212016-c812468e2115?w=800"
          alt="Tưới thấm ngược"
          class="w-full h-full object-cover"
        />
      </div>
    </div>

    <!-- Các dấu hiệu cần lưu ý (So sánh Thừa/Thiếu nước) -->
    <div class="space-y-4">
      <h3 class="text-base font-bold text-[#0f4c3a]">Các dấu hiệu cần lưu ý:</h3>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <!-- Khối Thừa nước -->
        <div class="bg-red-50/50 border-l-4 border-red-400 p-5 rounded-r-xl space-y-2">
          <h4 class="text-sm font-bold text-red-700">Thừa nước (Overwatering)</h4>
          <ul class="text-xs md:text-sm text-gray-600 space-y-1 list-disc pl-4">
            <li>Lá trở nên trong suốt hoặc vàng nhạt</li>
            <li>Lá mềm và dễ rụng khi chạm nhẹ</li>
            <li>Phần thân sát gốc có dấu hiệu thâm đen</li>
          </ul>
        </div>

        <!-- Khối Thiếu nước -->
        <div class="bg-amber-50/50 border-l-4 border-amber-400 p-5 rounded-r-xl space-y-2">
          <h4 class="text-sm font-bold text-amber-700">Thiếu nước (Underwatering)</h4>
          <ul class="text-xs md:text-sm text-gray-600 space-y-1 list-disc pl-4">
            <li>Lá bị nhăn nheo, mất đi độ căng mọng</li>
            <li>Màu sắc lá trở nên xỉn, không còn bóng</li>
            <li>Cây không phát triển thêm lá mới</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Khối Trích dẫn / Quote block -->
    <blockquote
      class="border-l-4 border-emerald-700 bg-[#f4f7f4] px-6 py-4 rounded-r-xl italic font-serif text-emerald-800 text-sm md:text-base font-medium my-8"
    >
      “Sen đá không chết vì thiếu nước nhanh bằng việc bị thừa nước. Sự kiên nhẫn là chìa khóa của
      một nghệ nhân chơi sen.”
    </blockquote>

    <p class="text-gray-600">
      Cuối cùng, hãy nhớ rằng mỗi loài sen đá có một "cá tính" riêng. Những loại lá dày như Sedum có
      thể chịu hạn tốt hơn so với những loại lá mỏng như Aeonium. Hãy dành thời gian quan sát cây
      mỗi ngày, bạn sẽ sớm nhận ra "ngôn ngữ" của chúng.
    </p>

    <!-- Thanh Footer chia sẻ & quay lại bài viết -->
    <div
      class="flex justify-between items-center border-t border-gray-100 pt-6 mt-12 text-xs md:text-sm"
    >
      <div class="flex items-center gap-3">
        <span class="text-gray-400">Chia sẻ bài viết</span>
        <button class="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 transition text-xs">
          f
        </button>
        <button class="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 transition text-xs">
          t
        </button>
        <button class="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 transition text-xs">
          🔗
        </button>
      </div>
      <a
        href="#"
        class="font-bold text-[#0f4c3a] hover:text-emerald-700 transition flex items-center gap-1"
      >
        Trở lại danh sách ➔
      </a>
    </div>
  </article>
</template>
