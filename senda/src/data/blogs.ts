export interface BlogPost {
  id: number
  slug: string
  title: string
  subtitle?: string
  category: string
  excerpt: string
  image: string
  published_at: string
  read_time: number
  author: {
    name: string
    avatar: string
    role: string
  }
  contentBlocks: {
    intro: string
    sections: {
      title: string
      text: string
      image?: string
      tips?: string[]
    }[]
    warnings?: {
      title: string
      items: string[]
    }
    quote?: string
    conclusion: string
  }
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    slug: 'nghe-thuat-tuoi-nuoc-sen-da',
    title: 'Nghệ Thuật Tưới Nước Sen Đá: Bao Nhiêu Là Đủ Để Cây Căng Mọng?',
    subtitle: 'Bí quyết lắng nghe nhu cầu độ ẩm của cây và quy tắc tưới thấm ngược chuẩn nhà vườn',
    category: 'Tưới nước',
    excerpt: 'Nước là yếu tố sống còn nhưng cũng là nguyên nhân gây chết sen đá hàng đầu đối với người mới chơi. Khám phá quy tắc 3-5 ngày và kỹ thuật tưới thấm ngược giúp gốc rễ luôn khỏe mạnh.',
    image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?q=80&w=1200&auto=format&fit=crop',
    published_at: '24 Tháng 7, 2026',
    read_time: 7,
    author: {
      name: 'Minh Anh',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200',
      role: 'Chuyên gia Chăm sóc Cây cảnh'
    },
    contentBlocks: {
      intro: 'Việc tưới nước cho sen đá thường được coi là thử thách lớn nhất đối với người mới bắt đầu. Khác với cây trồng thông thường, lá sen đá mọng nước đóng vai trò như một hồ chứa thu nhỏ. Khi bạn tưới quá nhiều, rễ cây sẽ ngập trong ẩm ướt và vỡ tế bào dẫn đến thối nhũn.',
      sections: [
        {
          title: '1. Quy tắc "Ngón tay cái" kiểm tra độ ẩm đất',
          text: 'Đừng bao giờ tưới nước theo lịch trình cố định 2 ngày/lần hay 3 ngày/lần! Độ ẩm không khí, nhiệt độ phòng và chất liệu chậu nung đều thay đổi tốc độ bốc hơi nước. Hãy chọc nhẹ một que gỗ hoặc ngón tay sâu khoảng 2-3 cm vào đất. Nếu đất rút ra hoàn toàn khô ráo và không dính hạt bẩn, đó mới là thời điểm cây cần bổ sung nước.',
          image: 'https://images.unsplash.com/photo-1530266014400-df3dbbfdfccb?w=800',
          tips: [
            'Chỉ tưới khi toàn bộ bầu đất đã khô hoàn toàn từ trên xuống đáy.',
            'Thà để cây chịu hạn vài ngày (lá hơi nhăn nhẹ) còn hơn tưới dồn dập làm úng rễ.',
            'Vào mùa hè oi nóng, nên tưới vào chiều mát hoặc tối muộn để tránh luộc rễ.'
          ]
        },
        {
          title: '2. Kỹ thuật tưới "Thấm Ngược" đỉnh cao',
          text: 'Thay vì dùng bình xịt xịt trực tiếp lên lá (dễ làm đọng đọng nước ở ngọn gây thối đọt), hãy chuẩn bị một khay nước cao khoảng 3-4cm. Đặt chậu sen đá có lỗ thoát nước đáy vào khay và để đất tự hút ẩm ngược lên trong 15-20 phút. Khi thấy lớp đất mặt ẩm nhẹ thì nhấc chậu ra ráo nước.',
          image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=800'
        }
      ],
      warnings: {
        title: 'Dấu hiệu nhận biết cây thừa hoặc thiếu nước:',
        items: [
          'Thừa nước: Lá trở nên trong suốt như thạch, mềm nhũn, chạm nhẹ là rụng khỏi thân.',
          'Thiếu nước: Lá dưới gốc bị nhăn nheo, teo quắt nhưng không bị mềm thối hay rụng.',
          'Thiếu nắng + Thừa nước: Cây vươn cao ngồng, lá thưa thớt và mất hẳn màu sắc nguyên bản.'
        ]
      },
      quote: '“Sen đá không chết vì thiếu nước nhanh bằng việc bị thừa nước. Sự kiên nhẫn và quan sát là chìa khóa của người yêu cây.”',
      conclusion: 'Hãy dành 2 phút mỗi sáng quan sát hình dáng lá và thân cây. Bạn sẽ sớm nhận ra "ngôn ngữ" riêng của từng chậu sen đá trong vườn nhà mình!'
    }
  },
  {
    id: 2,
    slug: 'huong-dan-tron-dat-sen-da',
    title: 'Công Thức Trộn Đất Cho Sen Đá Phù Hợp Mọi Thời Tiết',
    subtitle: 'Tỉ lệ kết hợp Đá Pumice, Perlite, Peat moss giúp thoát nước nhanh và rễ hô hấp tối đa',
    category: 'Trộn đất',
    excerpt: 'Đất mùn thông thường rất dễ giữ nước gây úng. Hướng dẫn tỉ lệ kết hợp Đá Pumice, Perlite, Peat moss và xỉ than chuẩn nhà vườn cho rễ sen đá hô hấp mượt mà.',
    image: 'https://images.unsplash.com/photo-1595856461821-482a5127027c?q=80&w=1200&auto=format&fit=crop',
    published_at: '20 Tháng 7, 2026',
    read_time: 6,
    author: {
      name: 'Minh Tuấn',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
      role: 'Kỹ sư Cây cảnh & Nông nghiệp'
    },
    contentBlocks: {
      intro: 'Bí kíp trồng sen đá thành công đến 80% nằm ở hỗn hợp đất trồng (Substrate). Sen đá hoang dã sống ở vùng sa mạc, núi đá sỏi cằn cỗi - nơi mưa xuống là nước trôi đi ngay lập tức. Đất trồng sen đá lý tưởng phải đáp ứng 2 tiêu chuẩn: Thoát nước trong 3-5 giây và có độ thông thoáng rễ.',
      sections: [
        {
          title: '1. Tỉ lệ phối trộn "Thần thánh" cho khí hậu Việt Nam',
          text: 'Công thức chuẩn nhất được các vườn giống khuyên dùng bao gồm: 40% Đá Pumice (Đá bọt) + 30% Đá Perlite (Trân châu) + 20% Phân trùn trùng/Mụn dừa xử lý + 10% Đá Masato/Rơm mục.',
          tips: [
            'Đá Pumice giúp tạo khoảng trống thoát nước và giữ rễ bám chắc.',
            'Đá Perlite xốp nhẹ, chống nén chặt đất sau thời gian dài tưới.',
            'Trộn thêm một ít phân trùn trùng để cung cấp dinh dưỡng hữu cơ mát cho cây.'
          ]
        },
        {
          title: '2. Xử lý đáy chậu đúng cách',
          text: 'Trước khi cho đất vào chậu, hãy lót một lớp đá Pumice size to (1-2cm) hoặc xỉ than đập vụn dưới đáy chậu dày khoảng 1-2cm. Lớp lót này ngăn chặn việc đất bít lỗ thoát nước bên dưới.',
        }
      ],
      quote: '“Đất trồng tốt là đất tưới vào là nước chảy róc rách ra đáy chậu ngay lập tức.”',
      conclusion: 'Sau khi trộn đất xong, hãy dùng tay bóp chặt một nắm đất rồi thả ra. Nếu đất tơi xốp bung rời ngay lập tức chứ không vón cục nghĩa là bạn đã thành công!'
    }
  },
  {
    id: 3,
    slug: 'huong-dan-nhan-giong-tu-la',
    title: 'Hướng Dẫn 5 Bước Nhân Giống Sen Đá Từ Lá Thành Công 99%',
    subtitle: 'Bí quyết tách lá lành lặn và tạo môi trường ẩm dịu cho lá mầm đâm chồi, nẩy rễ',
    category: 'Nhân giống',
    excerpt: 'Chỉ với những chiếc lá già khỏe mạnh, bạn có thể tự ươm thành hàng chục cây sen đá con dễ thương. Tìm hiểu kỹ thuật tách lá và ươm ẩm đúng cách.',
    image: 'https://images.unsplash.com/photo-1588698145290-79883bfd92fc?q=80&w=1200&auto=format&fit=crop',
    published_at: '15 Tháng 7, 2026',
    read_time: 8,
    author: {
      name: 'Hoàng Oanh',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200',
      role: 'Blogger Yêu Bán Sen Đá'
    },
    contentBlocks: {
      intro: 'Nhân giống sen đá bằng lá là một trải nghiệm tuyệt vời khi ngắm nhìn từng chồi mầm nhỏ li ti nhú ra từ cuống lá. Tuy nhiên, nếu thao tác sai cách khiến cuống lá bị rách, lá sẽ héo khô thay vì ra rễ.',
      sections: [
        {
          title: '1. Chọn lá và kỹ thuật tách lá chuẩn',
          text: 'Chọn những chiếc lá bánh tẻ ở giữa hoặc gần gốc, căng mọng, không bị sâu bệnh. Dùng tay lắc nhẹ lá sang hai bên trái phải rồi xoay nhẹ để cuống lá rời hoàn toàn khỏi thân cây.',
          tips: [
            'Tuyệt đối không dùng kéo cắt lá vì sẽ làm hỏng phần mô phân bào ở chân lá.',
            'Lá tách xong để ở nơi khô ráo, thoáng mát 2-3 ngày cho vết thương khô se lại.'
          ]
        },
        {
          title: '2. Đặt lá lên mặt đất ươm và chăm sóc chồi con',
          text: 'Xếp lá nằm ngang trên bề mặt lớp đất ươm ẩm nhẹ. Đặt khay ươm ở nơi có ánh sáng tán xạ nhẹ (tránh nắng trực tiếp gắt). Phun sương nhẹ bề mặt đất 2 ngày/lần.',
          image: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?w=800'
        }
      ],
      quote: '“Một chiếc lá rơi xuống đất cũng chứa đựng cả một sự sống mới sẵn sàng nảy mầm.”',
      conclusion: 'Sau khoảng 2-3 tuần, rễ hồng và mầm sen đá bé tí sẽ xuất hiện. Khi mầm cây con cao tầm 1.5cm và lá mẹ héo hẳn, bạn có thể tách ra trồng độc lập vào chậu nhỏ!'
    }
  },
  {
    id: 4,
    slug: 'cach-xu-ly-sen-da-ung-la-rep-sap',
    title: 'Bắt Bệnh Sen Đá: Cách Diệt Rệp Sáp Và Cấp Cứu Cây Bị Dập Úng',
    subtitle: 'Nhận biết sớm các triệu chứng rệp trắng, nấm lá và các bước phẫu thuật cắt thối cấp cứu',
    category: 'Trừ bệnh',
    excerpt: 'Phát hiện dấu hiệu lá sen đá bị trong suốt, mềm rũ hoặc xuất hiện đốm trắng rệp sáp. Hướng dẫn cách cách ly, cắt tỉa và xử lý dứt điểm bằng dung dịch tự nhiên.',
    image: 'https://images.unsplash.com/photo-1545167622-3a6ac756afa4?q=80&w=1200&auto=format&fit=crop',
    published_at: '10 Tháng 7, 2026',
    read_time: 5,
    author: {
      name: 'Văn Nam',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
      role: 'Bác sĩ Cây Cảnh'
    },
    contentBlocks: {
      intro: 'Rệp sáp trắng và nấm thối nhũn là hai "kẻ thù số một" của người chơi sen đá. Rệp sáp ẩn nấp ở các kẽ lá hút nhựa cây, khiến lá teo quắt và lây lan rất nhanh.',
      sections: [
        {
          title: '1. Xử lý rệp sáp triệt để bằng cồn 70 độ',
          text: 'Dùng tăm bông thấm cồn 70 độ chấm trực tiếp vào các ổ rệp trắng ở kẽ lá để làm tan lớp sáp bảo vệ của chúng. Phun dung dịch nước rửa chén pha loãng nhẹ hoặc xịt dung dịch cồn pha nước tỉ lệ 1:3 vào chiều mát.',
          tips: [
            'Cách ly cây bị bệnh ra xa khỏi các chậu sen đá khỏe mạnh ngay lập tức.',
            'Thay toàn bộ đất cũ vì trứng rệp có thể đang ủ trong đất.'
          ]
        },
        {
          title: '2. Phẫu thuật cắt cành cấp cứu sen đá bị thối thân',
          text: 'Nếu phát hiện thân cây có đoạn thâm đen nhũn ra: Dùng dao lam tiệt trùng cắt bỏ hoàn toàn phần thân bị thối cho đến khi nhìn thấy phần lõi thịt xanh khỏe mạnh hoàn toàn. Bôi bột quế hoặc cồn lau khô vết cắt, để 3-5 ngày ráo sẹo rồi cắm trồng lại.',
        }
      ],
      quote: '“Phát hiện sớm và quyết đoán cắt bỏ phần rễ thối là cách duy nhất cứu sống chậu sen quý giá của bạn.”',
      conclusion: 'Giữ cho vườn sen đá luôn thoáng gió và không để đọng nước đêm trên lá là cách phòng bệnh hiệu quả nhất!'
    }
  }
]
