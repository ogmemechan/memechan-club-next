import { FC } from "react";
import NavButton from "./NavButton";

export type NavbarProps = {
  tabs: string[];
  activeTab: string;
  onSelectTab: (tab: string) => void;
};

const Navbar: FC<NavbarProps> = ({ activeTab, onSelectTab }) => {
  return (
    <nav className="pixel-2 flex min-h-[89.2px] w-[430px] items-center justify-center bg-black">
      <div className="pixel-1 h-[calc(100%-8px)] w-[calc(100%-8px)] bg-pat-dark">
        <div className="grid grid-cols-5 gap-3 p-1">
          <NavButton
            key="rating"
            // className={`flex w-20 flex-col items-center text-center ${
            //   activeTab === "rating" ? "text-gray-900" : "text-gray-500"
            // }`}
            onClick={() => onSelectTab("rating")}
            disabled={activeTab === "rating"}
          >
            <svg
              width="32"
              height="28"
              viewBox="0 0 32 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M30.5455 6.22223V4.66667H27.6364V6.22223H26.1818V9.33333H27.6364V10.8889H26.1818V12.4444H24.7273V14H21.8182V12.4444H20.3637V9.33333H18.9091V6.22223H17.4546V4.66667H18.9091V1.55556H17.4546V0H14.5454V1.55556H13.0909V4.66667H14.5454V6.22223H13.0909V9.33333H11.6364V12.4444H10.1818V14H7.27273V12.4444H5.81819V10.8889H4.36364V9.33333H5.81819V6.22223H4.36364V4.66667H1.45455V6.22223H0V9.33333H1.45455V10.8889H2.90909V17.1111H4.36364V21.7777H5.81819V24.8889H7.27273V28H24.7273V24.8889H26.1818V21.7777H27.6364V17.1111H29.091V10.8889H30.5455V9.33333H32V6.22223H30.5455ZM24.7273 17.1111V21.7777H23.2727V24.8889H8.72728V21.7777H7.27273V17.1111H5.81819V15.5556H7.27273V17.1111H10.1818V15.5556H11.6364V14H13.0909V12.4444H14.5454V9.33333H17.4546V12.4444H18.9091V14H20.3637V15.5556H21.8182V17.1111H24.7273V15.5556H26.1818V17.1111H24.7273Z"
                fill="black"
              />
            </svg>
          </NavButton>

          <NavButton
            key="lobby"
            // className={`flex w-20 flex-col items-center text-center ${
            //   activeTab === "lobby" ? "text-gray-900" : "text-gray-500"
            // }`}
            onClick={() => onSelectTab("lobby")}
            disabled={activeTab === "lobby"}
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_4066_5950)">
                <path d="M32.0002 0H23.2729V2.90909H32.0002V0Z" fill="black" />
                <path
                  d="M32 -0.000222206V8.72705H29.0909V-0.000222206H32Z"
                  fill="black"
                />
                <path
                  d="M23.2729 2.90918H20.3638V5.81827H23.2729V2.90918Z"
                  fill="black"
                />
                <path
                  d="M20.3637 5.81836H17.4546V8.72745H20.3637V5.81836Z"
                  fill="black"
                />
                <path
                  d="M17.4545 8.72705H14.5454V11.6361H17.4545V8.72705Z"
                  fill="black"
                />
                <path
                  d="M14.5453 11.6362H11.6362V14.5453H14.5453V11.6362Z"
                  fill="black"
                />
                <path
                  d="M29.0907 8.72705H26.1816V11.6361H29.0907V8.72705Z"
                  fill="black"
                />
                <path
                  d="M26.182 11.6362H23.2729V14.5453H26.182V11.6362Z"
                  fill="black"
                />
                <path
                  d="M23.2729 14.5454H20.3638V17.4545H23.2729V14.5454Z"
                  fill="black"
                />
                <path
                  d="M20.3637 17.4546H17.4546V20.3637H20.3637V17.4546Z"
                  fill="black"
                />
                <path
                  d="M11.6361 23.2729H8.72705V26.182H11.6361V23.2729Z"
                  fill="black"
                />
                <path
                  d="M20.3637 23.2729H17.4546V26.182H20.3637V23.2729Z"
                  fill="black"
                />
                <path
                  d="M5.81827 29.0908H2.90918V31.9999H5.81827V29.0908Z"
                  fill="black"
                />
                <path
                  d="M2.90909 26.1816H0V31.9998H2.90909V26.1816Z"
                  fill="black"
                />
                <path
                  d="M8.72745 26.1816H5.81836V31.9998H8.72745V26.1816Z"
                  fill="black"
                />
                <path
                  d="M5.81818 23.2729H0V26.182H5.81818V23.2729Z"
                  fill="black"
                />
                <path
                  d="M20.3637 29.0908H17.4546V31.9999H20.3637V29.0908Z"
                  fill="black"
                />
                <path
                  d="M5.81827 8.72705H2.90918V11.6361H5.81827V8.72705Z"
                  fill="black"
                />
                <path
                  d="M23.2729 26.1816H20.3638V31.9998H23.2729V26.1816Z"
                  fill="black"
                />
                <path
                  d="M2.90909 8.72705H0V14.5452H2.90909V8.72705Z"
                  fill="black"
                />
                <path
                  d="M8.72745 20.3638H5.81836V23.2729H8.72745V20.3638Z"
                  fill="black"
                />
                <path
                  d="M8.72745 11.6362H5.81836V14.5453H8.72745V11.6362Z"
                  fill="black"
                />
                <path
                  d="M11.6361 14.5454H8.72705V20.3636H11.6361V14.5454Z"
                  fill="black"
                />
                <path
                  d="M5.81827 14.5454H2.90918V20.3636H5.81827V14.5454Z"
                  fill="black"
                />
                <path
                  d="M17.4546 23.2729V20.3638H11.6364V23.2729H17.4546Z"
                  fill="black"
                />
                <path
                  d="M17.4546 29.0907V26.1816H11.6364V29.0907H17.4546Z"
                  fill="black"
                />
              </g>
              <defs>
                <clipPath id="clip0_4066_5950">
                  <rect width="32" height="32" fill="white" />
                </clipPath>
              </defs>
            </svg>
          </NavButton>

          <NavButton
            key="mypet"
            // className={`flex w-20 flex-col items-center text-center ${
            //   activeTab === "mypet" ? "text-gray-900" : "text-gray-500"
            // }`}
            onClick={() => onSelectTab("mypet")}
            disabled={activeTab === "mypet"}
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="21.3335"
                y="22.3032"
                width="4.84848"
                height="2.90909"
                fill="black"
              />
              <rect
                x="8.72705"
                y="19.394"
                width="2.90909"
                height="2.90909"
                fill="black"
              />
              <rect
                x="5.81836"
                y="11.6362"
                width="2.90909"
                height="7.75758"
                fill="black"
              />
              <rect
                x="14.5454"
                y="11.6362"
                width="2.90909"
                height="7.75758"
                fill="black"
              />
              <rect
                x="26.1816"
                y="19.394"
                width="2.90909"
                height="2.90909"
                fill="black"
              />
              <rect y="26.1816" width="4.84848" height="2.90909" fill="black" />
              <rect
                x="2.90918"
                y="29.0908"
                width="5.81818"
                height="2.90909"
                fill="black"
              />
              <rect
                x="8.72705"
                y="26.1816"
                width="4.84848"
                height="2.90909"
                fill="black"
              />
              <rect
                x="13.5757"
                y="29.0908"
                width="10.6667"
                height="2.90909"
                fill="black"
              />
              <rect
                x="25.2119"
                y="8.72705"
                width="3.87879"
                height="2.90909"
                fill="black"
              />
              <rect
                x="7.75781"
                y="2.90918"
                width="2.90909"
                height="2.90909"
                fill="black"
              />
              <rect
                x="10.6665"
                y="5.81836"
                width="2.90909"
                height="2.90909"
                fill="black"
              />
              <rect
                x="13.5757"
                y="2.90918"
                width="2.90909"
                height="2.90909"
                fill="black"
              />
              <rect x="16.4849" width="8.72727" height="2.90909" fill="black" />
              <rect width="7.75758" height="2.90909" fill="black" />
              <rect
                x="21.3335"
                y="25.2119"
                width="2.90909"
                height="3.87879"
                fill="black"
              />
              <rect
                x="29.0908"
                y="11.6362"
                width="2.90909"
                height="7.75758"
                fill="black"
              />
              <rect x="22.3032" width="2.90909" height="13.5758" fill="black" />
              <rect width="2.90909" height="29.0909" fill="black" />
            </svg>
          </NavButton>

          <NavButton
            key="swap"
            // className={`flex w-20 flex-col items-center text-center ${
            //   activeTab === "swap" ? "text-gray-900" : "text-gray-500"
            // }`}
            onClick={() => onSelectTab("swap")}
            disabled={activeTab === "swap"}
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M32 19V20.4445H30.5455V23.3333H29.0909V26.2222H27.6364V27.6667H26.1818V29.1111H23.2727V30.5555H20.3636V32H11.6364V30.5555H8.72727V29.1111H5.81818V27.6667H2.90909V29.1111H1.45455V30.5555H0V20.4445H10.1818V21.8889H8.72727V23.3333H7.27273V26.2222H8.72727V27.6667H11.6364V29.1111H20.3636V27.6667H23.2727V26.2222H26.1818V23.3333H27.6364V19H32Z"
                fill="black"
              />
              <path
                d="M32 1.44445V11.5555H21.8182V10.1111H23.2727V8.66667H24.7273V5.77778H23.2727V4.33333H20.3636V2.8889H11.6364V4.33333H8.72727V5.77778H5.81818V8.66667H4.36364V13H0V11.5555H1.45455V8.66667H2.90909V5.77778H4.36364V4.33333H5.81818V2.8889H8.72727V1.44445H11.6364V0H20.3636V1.44445H23.2727V2.8889H26.1818V4.33333H29.0909V2.8889H30.5455V1.44445H32Z"
                fill="black"
              />
            </svg>
          </NavButton>

          <NavButton
            key="profile"
            // className={`flex w-20 flex-col items-center text-center ${
            //   activeTab === "profile" ? "text-gray-900" : "text-gray-500"
            // }`}
            onClick={() => onSelectTab("profile")}
            disabled={activeTab === "profile"}
          >
            <svg
              width="29"
              height="32"
              viewBox="0 0 29 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M21.5834 5.66666V2.83333H20.1666V1.41666H17.3334V0H11.6666V1.41666H8.83337V2.83333H7.41666V5.66666H6V11.3334H7.41666V14.1666H8.83337V15.5834H11.6666V17H17.3334V15.5834H20.1666V14.1666H21.5834V11.3334H23V5.66666H21.5834ZM18.75 11.3334V12.75H17.3334V14.1666H11.6666V12.75H10.25V11.3334H8.83337V5.66666H10.25V4.25H11.6666V2.83333H17.3334V4.25H18.75V5.66666H20.1666V11.3334H18.75Z"
                fill="black"
              />
              <path
                d="M27.5499 25.9999V24.5H26.1V23H24.65V21.5H21.75V20H7.24999V21.5H4.34999V23H2.9V24.5H1.45001V25.9999H0V30.4999H1.45001V32H27.5499V30.4999H29V25.9999H27.5499ZM4.34999 25.9999V24.5H7.24999V23H21.75V24.5H24.65V25.9999H26.1V29H2.9V25.9999H4.34999Z"
                fill="black"
              />
            </svg>
          </NavButton>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
