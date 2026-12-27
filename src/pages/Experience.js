import {
  faCircle,
  faLocationDot,
  faStar,
  faWrench,
} from "@fortawesome/free-solid-svg-icons";
import { faLayerGroup } from "@fortawesome/free-solid-svg-icons/faLayerGroup";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function Experience() {
  return (
    <div className="w-full min-h-[86vh] py-10">
      <div className="flex-1">
        <h2 className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">
          My Journey
        </h2>
        <h2 className="text-3xl font-bold dark:text-gray-100">
          Work Experience
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-3 max-w-[350px] leading-7">
          My professional journey, where i've gained experience and grown as a
          developer.
        </p>
      </div>
      <div className="mt-10 grid grid-cols md:grid-cols-5 md:grid-row-2 gap-3">
        {/* left */}
        <div className="md:col-start-1 md:col-end-4 md:row-start-1 md:row-end-3  border border-gray-200 dark:border-slate-700 p-5 rounded-lg bg-white dark:bg-slate-800">
          <div className="flex gap-x-5 border-b border-gray-200 dark:border-slate-700 pb-8">
            <div className="w-[100px] h-[80px] border border-gray-200 dark:border-slate-500 rounded-md flex justify-center items-center bg-white dark:bg-slate-700">
              <img
                className="w-30"
                src="/images/blockdev-logo.webp"
                alt="blockdev-logo.png"
              />
            </div>
            <div className="w-full">
              <div className="w-full flex flex-col sm:flex-row justify-between">
                <h4 className="text-base font-bold dark:text-gray-100">
                  BlocDev
                </h4>
                <p className="text-[11px] sm:text-xs font-medium text-gray-500 dark:text-gray-400">
                  May, 2025 - Nov, 2026
                </p>
              </div>
              <h5 className="text-sm font-medium text-gray-500 dark:text-gray-400 my-1">
                Mobile Developer
              </h5>

              <div className="flex items-center gap-x-3">
                <div className="flex items-center gap-x-1">
                  <FontAwesomeIcon
                    className="text-xs text-gray-500 dark:text-gray-400"
                    icon={faLocationDot}
                  />
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Remote
                  </p>
                </div>
                <FontAwesomeIcon
                  className="text-[4px] text-gray-500 dark:text-gray-400"
                  icon={faCircle}
                />
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Contract
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Worked on the development, maintenance, and modernization of a
              client-facing e-commerce mobile application after taking over the
              project from an external vendor.
            </p>

            <div className="mt-8">
              <div className="flex items-center gap-x-3 mb-2 dark:text-gray-100">
                <FontAwesomeIcon icon={faStar} />
                <h5 className="text-base font-semibold">Key Contributions</h5>
              </div>
              <ul className="ml-8 list-disc list-inside text-sm leading-7 text-gray-500 dark:text-gray-400">
                <li>
                  Developed and maintained various e-commerce features based on
                  product and business requirement.
                </li>
                <li>
                  Redesigned the application UI and improved the overall user
                  experience.
                </li>
                <li>
                  Rewrote the codebase from JavaScript to TypeScript and
                  migrated the project to a feature-based architecture to
                  improve code quality, maintainability, and scalability.
                </li>
                <li>
                  Upgraded React Native and third-party libraries to support the
                  latest Android and iOS platform requirements.
                </li>
                <li>
                  Implemented integrations such as Google Sign-In, Apple
                  Sign-In, and push notifications.
                </li>
                <li>
                  Improved existing features, fixed bugs, and enchanced
                  application stability throughout the handover and ongoing
                  development process.
                </li>
                <li>
                  Managed and deployed application updates to the Google Play
                  Store and Apple App Store.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* right */}
        <div className="md:col-start-4 md:col-end-6 border border-gray-200 dark:border-slate-700 p-5 bg-white dark:bg-slate-800 rounded-lg">
          <div className="dark:text-gray-100">
            <div className="flex items-center gap-x-3">
              <FontAwesomeIcon className="text-xl" icon={faLayerGroup} />
              <h4 className="text-xl font-semibold">Tech Stack Used</h4>
            </div>
            <p className="text-sm w-[80%] text-gray-500 dark:text-gray-400 mt-1">
              Technologies and tools used during my work at BlocDev
            </p>
          </div>

          <ul className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-2">
            <li className="flex items-center justify-center gap-x-2 border border-gray-200 dark:border-slate-500 px-1 py-2 rounded-md">
              <i className="text-xl devicon-reactnative-original colored"></i>
              <h5 className="text-[11px] font-semibold dark:text-gray-200">
                React Native
              </h5>
            </li>

            <li className="flex justify-center items-center gap-x-2 border border-gray-200 dark:border-slate-500 px-1 py-2 rounded-md">
              <i className="text-xl devicon-typescript-plain colored"></i>
              <h5 className="text-[11px] font-semibold dark:text-gray-200">
                TypeScript
              </h5>
            </li>

            <li className="flex justify-center items-center gap-x-2 border border-gray-200 dark:border-slate-500 px-1 py-2 rounded-md">
              <i className="text-xl devicon-redux-original colored"></i>
              <h5 className="text-[11px] font-semibold dark:text-gray-200">
                Redux Toolkit
              </h5>
            </li>

            <li className="flex justify-center items-center gap-x-2 border border-gray-200 dark:border-slate-500 px-1 py-2 rounded-md">
              <i class="text-xl devicon-reactnavigation-original colored"></i>

              <h5 className="text-[11px] font-semibold dark:text-gray-200">
                React Navigation
              </h5>
            </li>

            <li className="flex justify-center items-center gap-x-2 border border-gray-200 dark:border-slate-500 px-1 py-2 rounded-md">
              <i className="text-xl devicon-axios-plain colored"></i>
              <h5 className="text-[11px] font-semibold dark:text-gray-200">
                Axios
              </h5>
            </li>

            <li className="flex justify-center items-center gap-x-2 border border-gray-200 dark:border-slate-500 px-1 py-2 rounded-md">
              <i className="text-xl devicon-firebase-plain colored"></i>
              <h5 className="text-[11px] font-semibold dark:text-gray-200">
                Firebase Messaging
              </h5>
            </li>
          </ul>
        </div>

        <div className="md:col-start-4 md:col-end-6 md:row-start-2 md:row-end-3 border border-gray-200 dark:border-slate-700 p-5 bg-white dark:bg-slate-800 rounded-lg">
          <div className="dark:text-gray-100">
            <div className="flex items-center gap-x-3">
              <FontAwesomeIcon className="text-xl" icon={faWrench} />
              <h4 className="text-xl font-semibold ">Development Tools</h4>
            </div>
            <p className="text-sm w-[80%] text-gray-500 dark:text-gray-400 mt-1">
              Tools used to support my development workflow
            </p>
          </div>

          <ul className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-2">
            <li className="flex items-center justify-center gap-x-2 border border-gray-200 dark:border-slate-500 px-1 py-2 rounded-md">
              <i class="text-xl devicon-xcode-plain colored"></i>

              <h5 className="text-[11px] font-semibold dark:text-gray-200">
                Xcode
              </h5>
            </li>

            <li className="flex justify-center items-center gap-x-2 border border-gray-200 dark:border-slate-500 px-1 py-2 rounded-md">
              <i class="text-xl devicon-androidstudio-plain colored"></i>

              <h5 className="text-[11px] font-semibold dark:text-gray-200">
                Android Studio
              </h5>
            </li>

            <li className="flex justify-center items-center gap-x-2 border border-gray-200 dark:border-slate-500 px-1 py-2 rounded-md">
              <i className="text-xl devicon-git-plain colored"></i>
              <h5 className="text-[11px] font-semibold dark:text-gray-200">
                Git
              </h5>
            </li>

            <li className="flex justify-center items-center gap-x-2 border border-gray-200 dark:border-slate-500 px-1 py-2 rounded-md">
              <i class="text-xl devicon-github-original colored"></i>

              <h5 className="text-[11px] font-semibold dark:text-gray-200">
                Github
              </h5>
            </li>

            <li className="flex justify-center items-center gap-x-2 border border-gray-200 dark:border-slate-500 px-1 py-2 rounded-md">
              <i class="text-xl devicon-postman-plain colored"></i>

              <h5 className="text-[11px] font-semibold dark:text-gray-200">
                Postman
              </h5>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Experience;
