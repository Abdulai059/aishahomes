import React from "react";

const Maintance = () => {
  return (
    <div>
      <section class="relative w-full lg:my-0 my-24 min-h-screen">
        <div class="justify-end items-center flex lg:flex-row flex-col lg:gap-0 gap-10">
          <div class="lg:w-2/3 md:pr-14 pr-5 md:pl-28 pl-5 flex-col justify-center items-center lg:gap-24 gap-12 flex lg:h-screen w-full">
            <div class="w-full flex-col justify-center items-center gap-10 flex">
              <div className="mb-2 flex justify-center bg-white rounded-lg p-4 border border-gray-200">
                <img
                  src="/logo/logo1.jpeg"
                  alt="Aisha Homes logo"
                  className="h-28 sm:h-28 w-auto object-contain"
                />
              </div>
              <div class="w-full flex-col justify-start items-center gap-2.5 flex">
                <h2 class="text-center text-gray-800 text-3xl font-bold font-manrope leading-normal">
                  Aisha Homes is coming back soon!
                </h2>
                <p class="text-center text-gray-500 text-base font-normal leading-relaxed">
                  We're rebuilding our website. You can still book with us by
                  phone or email.
                </p>
              </div>
              <div className="w-full flex flex-col justify-center items-center gap-3">
                <h6 className="text-center text-gray-500 text-base font-medium leading-relaxed">
                  Contact us to make a reservation
                </h6>

                <div className="w-full max-w-xl grid grid-cols-1 sm:grid-cols-2 gap-3 text-center text-sm leading-relaxed">
                  <div className="p-4 rounded-lg border border-gray-300 bg-white">
                    <p className="text-gray-800 font-bold font-manrope">
                      Reservations &amp; Front Desk
                    </p>
                    <a
                      className="block text-gray-500 mt-1"
                      href="tel:+233549337820"
                    >
                      054 933 7820
                    </a>
                    <a
                      className="block text-indigo-600 break-all"
                      href="mailto:reservations@aishahomesgh.com"
                    >
                      reservations@aishahomesgh.com
                    </a>
                    <a
                      className="block text-indigo-600 break-all"
                      href="mailto:info@aishahomeghs.com"
                    >
                      info@aishahomeghs.com
                    </a>
                  </div>

                  <div className="p-4 rounded-lg border border-gray-300 bg-white">
                    <p className="text-gray-800 font-bold font-manrope">
                      Manager
                    </p>
                    <a
                      className="block text-gray-500 mt-1"
                      href="tel:+233541128049"
                    >
                      054 112 8049
                    </a>
                    <a className="block text-gray-500" href="tel:+233544863493">
                      054 486 3493
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div class="hidden sm:flex w-full flex-col justify-center items-center gap-2.5">
              <h6 class="text-center text-gray-900 text-base font-medium leading-relaxed">
                Follow Us!
              </h6>
              <div class="justify-center items-center gap-3.5 inline-flex">
                <a
                  href=""
                  class="group p-2 bg-gradient-to-tr from-indigo-600 to-indigo-400 rounded-full justify-start items-start gap-2.5 flex"
                >
                  <svg
                    class="group-hover:scale-125 transition-all duration-700 ease-in-out"
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <path
                      d="M13.077 10.7334L13.4445 8.43298H11.1808V6.93772C11.1808 6.3087 11.4968 5.69406 12.5074 5.69406H13.5511V3.73512C12.9433 3.63964 12.3292 3.58798 11.7136 3.58057C9.8505 3.58057 8.63412 4.68404 8.63412 6.67892V8.43298H6.56885V10.7334H8.63412V16.2975H11.1808V10.7334H13.077Z"
                      fill="white"
                    />
                  </svg>
                </a>
                <a
                  href=""
                  class="group p-2 bg-gradient-to-tr from-indigo-600 to-indigo-400 rounded-full justify-start items-start gap-2.5 flex"
                >
                  <svg
                    class="group-hover:scale-125 transition-all duration-700 ease-in-out"
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <path
                      d="M11.3214 8.93666L16.4919 3.05566H15.2667L10.7772 8.16205L7.1914 3.05566H3.05566L8.47803 10.7774L3.05566 16.9446H4.28097L9.022 11.552L12.8088 16.9446H16.9446L11.3211 8.93666H11.3214ZM9.64322 10.8455L9.09382 10.0765L4.72246 3.95821H6.60445L10.1322 8.8959L10.6816 9.66481L15.2672 16.083H13.3852L9.64322 10.8458V10.8455Z"
                      fill="white"
                    />
                  </svg>
                </a>
                <a
                  href=""
                  class="group p-2 bg-gradient-to-tr from-indigo-600 to-indigo-400 rounded-full justify-start items-start gap-2.5 flex"
                >
                  <svg
                    class="group-hover:scale-125 transition-all duration-700 ease-in-out"
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <path
                      d="M7.7117 9.93907C7.7117 8.66068 8.76298 7.62407 10.0601 7.62407C11.3573 7.62407 12.4092 8.66068 12.4092 9.93907C12.4092 11.2175 11.3573 12.2541 10.0601 12.2541C8.76298 12.2541 7.7117 11.2175 7.7117 9.93907ZM6.44187 9.93907C6.44187 11.9085 8.06177 13.505 10.0601 13.505C12.0585 13.505 13.6784 11.9085 13.6784 9.93907C13.6784 7.96963 12.0585 6.37318 10.0601 6.37318C8.06177 6.37318 6.44187 7.96963 6.44187 9.93907ZM12.9761 6.2318C12.976 6.39661 13.0256 6.55775 13.1184 6.69483C13.2113 6.8319 13.3433 6.93877 13.4978 7.0019C13.6523 7.06503 13.8223 7.0816 13.9863 7.04951C14.1503 7.01743 14.301 6.93812 14.4193 6.82162C14.5377 6.70512 14.6182 6.55667 14.6509 6.39503C14.6836 6.23339 14.667 6.06583 14.603 5.91353C14.5391 5.76124 14.4307 5.63105 14.2917 5.53942C14.1527 5.4478 13.9893 5.39886 13.822 5.3988H13.8217C13.5975 5.3989 13.3825 5.48668 13.224 5.64287C13.0654 5.79906 12.9763 6.01087 12.9761 6.2318ZM7.21337 15.5917C6.52637 15.5609 6.15296 15.4481 5.90481 15.3528C5.57583 15.2266 5.3411 15.0762 5.0943 14.8334C4.8475 14.5905 4.69474 14.3594 4.56722 14.0351C4.47049 13.7907 4.35605 13.4226 4.32482 12.7455C4.29066 12.0135 4.28384 11.7936 4.28384 9.93913C4.28384 8.08463 4.29123 7.86535 4.32482 7.13274C4.35611 6.45568 4.47139 6.0883 4.56722 5.84313C4.6953 5.51891 4.84784 5.28757 5.0943 5.04435C5.34076 4.80113 5.57526 4.65057 5.90481 4.52491C6.15285 4.42957 6.52637 4.3168 7.21337 4.28602C7.95613 4.25235 8.17925 4.24563 10.0601 4.24563C11.9411 4.24563 12.1644 4.25291 12.9078 4.28602C13.5948 4.31685 13.9676 4.43046 14.2163 4.52491C14.5453 4.65057 14.7801 4.80146 15.0268 5.04435C15.2736 5.28724 15.4258 5.51891 15.5539 5.84313C15.6507 6.08757 15.7651 6.45568 15.7963 7.13274C15.8305 7.86535 15.8373 8.08463 15.8373 9.93913C15.8373 11.7936 15.8305 12.0129 15.7963 12.7455C15.765 13.4226 15.65 13.7906 15.5539 14.0351C15.4258 14.3594 15.2733 14.5907 15.0268 14.8334C14.7804 15.076 14.5453 15.2266 14.2163 15.3528C13.9683 15.4481 13.5948 15.5609 12.9078 15.5917C12.165 15.6254 11.9419 15.6321 10.0601 15.6321C8.1784 15.6321 7.9559 15.6254 7.21337 15.5917ZM7.15503 3.03668C6.40489 3.07035 5.8923 3.18757 5.44465 3.35924C4.98105 3.53652 4.58859 3.77435 4.19641 4.16024C3.80423 4.54613 3.56352 4.93352 3.38364 5.39041C3.20945 5.83185 3.09051 6.33674 3.05635 7.07602C3.02162 7.81646 3.01367 8.05318 3.01367 9.93907C3.01367 11.825 3.02162 12.0617 3.05635 12.8021C3.09051 13.5415 3.20945 14.0463 3.38364 14.4877C3.56352 14.9444 3.80429 15.3322 4.19641 15.7179C4.58853 16.1036 4.98105 16.3411 5.44465 16.5189C5.89314 16.6906 6.40489 16.8078 7.15503 16.8415C7.90675 16.8751 8.14655 16.8835 10.0601 16.8835C11.9737 16.8835 12.2139 16.8757 12.9653 16.8415C13.7155 16.8078 14.2277 16.6906 14.6756 16.5189C15.139 16.3411 15.5317 16.1038 15.9239 15.7179C16.3161 15.332 16.5563 14.9444 16.7367 14.4877C16.9108 14.0463 17.0304 13.5414 17.064 12.8021C17.0981 12.0611 17.1061 11.825 17.1061 9.93907C17.1061 8.05318 17.0981 7.81646 17.064 7.07602C17.0298 6.33668 16.9108 5.83157 16.7367 5.39041C16.5563 4.9338 16.3154 4.54674 15.9239 4.16024C15.5323 3.77374 15.139 3.53652 14.6762 3.35924C14.2277 3.18757 13.7154 3.0698 12.9658 3.03668C12.2145 3.00302 11.9743 2.99463 10.0607 2.99463C8.14712 2.99463 7.90675 3.00246 7.15503 3.03668Z"
                      fill="white"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <div class="bg-blue-100 justify-center items-center gap-2.5 flex lg:py-28 py-10 lg:h-screen lg:w-2/6 w-full">
            <img
              src="https://pagedone.io/asset/uploads/1718099163.png"
              alt="under maintenance images"
              class="object-cover"
            />
          </div>
        </div>
      </section>

      <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
      <script src="https://cdn.jsdelivr.net/npm/pagedone@1.1.2/src/js/pagedone.js"></script>
      <script src="https://cdn.jsdelivr.net/npm/swiper@10/swiper-bundle.min.js"></script>
    </div>
  );
};

export default Maintance;
