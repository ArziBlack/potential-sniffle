import { Search, MapPin } from 'lucide-react';

export default function AboutMe() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-gray-100">
      {/* Header Section */}
      <div className="bg-blue-700 px-8 lg:px-16 py-8 lg:py-12">
        <h1 className="text-5xl lg:text-7xl font-bold text-white tracking-tight">
          about <span className="inline-block w-32 lg:w-48 h-2 bg-white align-middle mx-4"></span> me
        </h1>
      </div>

      {/* Main Content */}
      <div className="px-8 lg:px-16 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            <h2 className="text-5xl lg:text-6xl font-bold text-blue-800 leading-tight">
              Hello, I'm Huy.
            </h2>
            
            <div className="space-y-6">
              <p className="text-lg text-gray-800 leading-relaxed">
                I'm Duc Huy, I have the opportunity to experience and develop in creative environment 
                since 2016. I always desire to breakthrough from my limitations. By honing design skills 
                through years of education and experience, I believe that my design created can 
                connect well with your audiences.
              </p>
              
              <p className="text-base text-gray-700 leading-relaxed">
                Mình là Đức Huy, mình có cơ hội được đóng hành và phát triển trong môi trường sáng tạo 
                từ năm 2016. Với mong muốn khải phá giới hạn bản thân bằng những kiến thức và kỹ năng 
                được rèn giũa, mình tin chắc mỗi bản thiết kế được tạo ra đều có thể "sống" cùng người nhìn.
              </p>
            </div>

            {/* LinkedIn and CTA */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center pt-4">
              <div className="flex items-center gap-3 px-6 py-3 bg-white rounded-full border-2 border-blue-700 shadow-sm">
                <Search className="w-5 h-5 text-blue-700" />
                <span className="text-blue-700 font-medium">linkedin.com/in/duchuy-td</span>
              </div>
              
              <button className="text-blue-700 font-bold text-lg hover:text-blue-800 transition-colors underline decoration-2 underline-offset-4">
                Work with me!
              </button>
            </div>
          </div>

          {/* Right Column - Profile Card */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative bg-white rounded-3xl shadow-xl overflow-hidden max-w-md w-full">
              {/* Profile Image */}
              <div className="relative h-80 bg-gray-200">
                <img 
                  src="/api/placeholder/400/320" 
                  alt="Duc Huy Profile"
                  className="w-full h-full object-cover"
                />
                {/* Decorative blue dot */}
                <div className="absolute top-8 right-8 w-8 h-8 bg-blue-600 rounded-full"></div>
              </div>
              
              {/* Card Info */}
              <div className="p-6 space-y-2">
                <h3 className="text-3xl font-bold text-gray-900">
                  Graphic Designer
                </h3>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-5 h-5" />
                  <span className="text-lg">Ho Chi Minh, Vietnam</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}