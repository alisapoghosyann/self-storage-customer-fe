'use client';
import { Text, TextStyle } from '../../elements/typography/text';
import Dropdown from '@/app/reusable/dropdown';
import IconDown from '@/assets/icons/chevron-down.svg';
import Button from '@/app/elements/button/button';
import Image from 'next/image';
import CompanyLogo from '@/assets/images/logo.png';
import { useEffect, useState } from 'react';
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  TransitionChild,
} from '@headlessui/react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { NAVIGATION } from '@/constants/data';
import { useDataStore } from '@/store/zustand/data';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const onClick = () => {};

const Navbar = () => {
  const [auth, setAuth] = useState(false);
  useEffect(() => {
    if (Cookies.get('accessToken')) {
      setAuth(true);
    }
  }, []);

  const router = useRouter();
  const { borderRadius, primaryColor } = useDataStore();
  const buttonStyle = {
    borderRadius: `${borderRadius || 0}px`,
    backgroundColor: primaryColor || 'gray',
  };
  const buttonSignInStyle = {
    borderRadius: `${borderRadius || 12}px`,
    backgroundColor: primaryColor || 'gray',
  };

  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <>
      <div>
        <Dialog
          open={sidebarOpen}
          onClose={setSidebarOpen}
          className="relative z-50"
        >
          <DialogBackdrop
            transition
            className="fixed inset-0 bg-gray-900/80 transition-opacity duration-300 ease-linear data-[op]:opacity-0"
          />
          <div className="fixed inset-0 flex flex-row-reverse">
            <DialogPanel
              transition
              className="relative ml-16 flex w-full max-w-xs flex-1 transform transition duration-300 ease-in-out data-[closed]:translate-x-full"
            >
              <TransitionChild>
                <div className="absolute left-0 top-0 flex w-full items-center justify-between px-4 pt-5">
                  <Image
                    src={CompanyLogo}
                    alt="Company Logo"
                    width={44}
                    height={44}
                    className="hover:cursor-pointer"
                  />
                  <button
                    type="button"
                    onClick={() => setSidebarOpen(false)}
                    className="-m-2.5 p-2.5"
                  >
                    <XMarkIcon
                      aria-hidden="true"
                      className="size-6 text-black"
                    />
                  </button>
                </div>
              </TransitionChild>

              <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white px-6 py-3 ring-1 ring-white/10">
                <nav className="mt-16 flex flex-1 flex-col">
                  <ul role="list" className="flex flex-col gap-10">
                    <li>
                      <ul role="list" className="-mx-2 space-y-1">
                        {NAVIGATION.map((item) => (
                          <li key={item.name} className="relative">
                            {item.submenu ? (
                              <Dropdown
                                poper={
                                  <div className="flex cursor-pointer items-center gap-1 p-2 text-sm/6 font-normal text-gray-900">
                                    <Text
                                      style={TextStyle.BodySmNormal}
                                      className="text-nowrap"
                                      value={item.name}
                                    />
                                    <IconDown />
                                  </div>
                                }
                                position="bottom"
                                items={item.submenu.map((sub) => ({
                                  title: sub.name,
                                }))}
                                onClick={onClick}
                              />
                            ) : (
                              <a
                                href={item.href}
                                className="group flex gap-x-3 rounded-md p-2 text-sm/6 font-normal text-gray-900"
                              >
                                {item.name}
                              </a>
                            )}
                          </li>
                        ))}
                      </ul>
                    </li>
                    <li>
                      <Button
                        type="button"
                        className="w-full"
                        style={buttonStyle}
                      >
                        <Link href="/dashboard/location">
                          <Text
                            style={TextStyle.BodySmNormal}
                            className="text-nowrap text-white"
                            value="View locations"
                          />
                        </Link>
                      </Button>
                      <Button type="button" className="w-full">
                        <Link href="/dashboard/profile">
                          <Text
                            style={TextStyle.BodySmNormal}
                            className="text-nowrap text-white"
                            value="profile"
                          />
                        </Link>
                      </Button>
                    </li>
                  </ul>
                </nav>
              </div>
            </DialogPanel>
          </div>
        </Dialog>

        <div className="hidden lg:inset-y-0 xl:z-50 xl:flex">
          <nav className="flex flex-1 items-center gap-4">
            <ul role="list" className="flex flex-1 gap-6">
              {NAVIGATION.map((item) => (
                <li key={item.name} className="relative">
                  {item.submenu ? (
                    <Dropdown
                      poper={
                        <div className="flex cursor-pointer items-center gap-1 p-2 text-sm/6 font-normal text-gray-900">
                          <Text
                            style={TextStyle.BodySmNormal}
                            className="text-nowrap"
                            value={item.name}
                          />
                          <IconDown />
                        </div>
                      }
                      position="bottom"
                      items={item.submenu.map((sub) => ({
                        title: sub.name,
                      }))}
                      onClick={onClick}
                    />
                  ) : (
                    <a
                      href={item.href}
                      className="group flex gap-x-3 rounded-md p-2 text-sm/6 font-normal text-gray-900"
                    >
                      {item.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
            {auth && (
              <Button type="button" style={buttonStyle}>
                <Text
                  style={TextStyle.BodySmNormal}
                  className="text-nowrap text-white"
                  value="View locations"
                />
              </Button>
            )}
            {!auth && (
              <Button
                onClick={() => router.push('/login')}
                className="w-[113px] rounded-[12px]"
                style={buttonSignInStyle}
              >
                <Text
                  style={TextStyle.BodySmNormal}
                  className="text-nowrap text-white"
                  value="Sing In"
                />
              </Button>
            )}
          </nav>
        </div>

        <div className="absolute right-4 xl:pl-72">
          <div className="sticky top-0 z-40 flex shrink-0 items-center gap-x-4 bg-white px-4 sm:gap-x-6 sm:px-6 xl:hidden xl:h-16 xl:px-8">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="-m-2.5 text-gray-700 xl:hidden"
            >
              <Bars3Icon aria-hidden="true" className="size-6" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
