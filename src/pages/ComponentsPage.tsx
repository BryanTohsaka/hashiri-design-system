import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Alert, AlertTitle, AlertDescription } from '../components/ui/Alert';
import { Avatar } from '../components/ui/Avatar';
import { Skeleton } from '../components/ui/Skeleton';
import { Switch } from '../components/ui/Switch';
import { Slider } from '../components/ui/Slider';
import { Calendar } from '../components/ui/Calendar';
import { Accordion, SimpleAccordionItem } from '../components/ui/Accordion';
import { DialogDemo } from '../components/ui/Dialog';
import { PopoverDemo } from '../components/ui/Popover';
import { Tooltip } from '../components/ui/Tooltip';
import { DropdownMenuDemo } from '../components/ui/DropdownMenu';
import { MenubarDemo } from '../components/ui/MenuBar';
import { Pagination, PaginationContent, PaginationItem, PaginationPrevious, PaginationNext, PaginationLink, PaginationEllipsis } from '../components/ui/Pagination';
import { Sidebar, SidebarHeader, SidebarContent, SidebarFooter, SidebarItem } from '../components/ui/Sidebar';
import { Mail, ArrowRight, Github, Info } from 'lucide-react';

export function ComponentsPage() {
    return (
        <div className="space-y-16">
            <div>
                <h1 className="text-3xl font-bold tracking-tight mb-4">Components</h1>
                <p className="text-zinc-600 dark:text-zinc-400 text-lg">
                    Building blocks for application interfaces, designed for consistency and usability.
                </p>
            </div>

            {/* Navigation & Overlay */}
            <section className="space-y-8">
                <h2 className="text-2xl font-bold tracking-tight">Navigation & Overlay</h2>
                <div className="grid gap-12 md:grid-cols-2">

                    {/* Accordion */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold border-b border-zinc-200 dark:border-zinc-800 pb-2">Accordion</h3>
                        <Accordion>
                            <SimpleAccordionItem title="Is it accessible?">
                                Yes. It adheres to the WAI-ARIA design pattern.
                            </SimpleAccordionItem>
                            <SimpleAccordionItem title="Is it styled?">
                                Yes. It comes with default styles that matches the other components' aesthetic.
                            </SimpleAccordionItem>
                            <SimpleAccordionItem title="Is it animated?">
                                Yes. It includes basic expansion animations.
                            </SimpleAccordionItem>
                        </Accordion>
                    </div>

                    {/* Dialog & Popover */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold border-b border-zinc-200 dark:border-zinc-800 pb-2">Overlays</h3>
                        <div className="flex flex-wrap gap-4">
                            <DialogDemo />
                            <PopoverDemo />
                            <DropdownMenuDemo />
                        </div>
                        <div className="pt-4">
                            <Tooltip content="Add to library">
                                <Button variant="ghost" size="sm"><Info className="h-4 w-4 mr-2" /> Hover me</Button>
                            </Tooltip>
                        </div>
                    </div>

                    {/* Menubar */}
                    <div className="space-y-4 md:col-span-2">
                        <h3 className="text-lg font-semibold border-b border-zinc-200 dark:border-zinc-800 pb-2">Menu Bar</h3>
                        <MenubarDemo />
                    </div>

                    {/* Pagination */}
                    <div className="space-y-4 md:col-span-2">
                        <h3 className="text-lg font-semibold border-b border-zinc-200 dark:border-zinc-800 pb-2">Pagination</h3>
                        <Pagination>
                            <PaginationContent>
                                <PaginationItem>
                                    <PaginationPrevious onClick={() => { }} />
                                </PaginationItem>
                                <PaginationItem>
                                    <PaginationLink onClick={() => { }}>1</PaginationLink>
                                </PaginationItem>
                                <PaginationItem>
                                    <PaginationLink onClick={() => { }} isActive>
                                        2
                                    </PaginationLink>
                                </PaginationItem>
                                <PaginationItem>
                                    <PaginationLink onClick={() => { }}>3</PaginationLink>
                                </PaginationItem>
                                <PaginationItem>
                                    <PaginationEllipsis />
                                </PaginationItem>
                                <PaginationItem>
                                    <PaginationNext onClick={() => { }} />
                                </PaginationItem>
                            </PaginationContent>
                        </Pagination>
                    </div>
                </div>
            </section>

            {/* Layout */}
            <section className="space-y-8">
                <h2 className="text-2xl font-bold tracking-tight">Layout</h2>
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold border-b border-zinc-200 dark:border-zinc-800 pb-2">Sidebar</h3>
                    <div className="h-[400px] border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden flex">
                        <Sidebar>
                            <SidebarHeader>
                                <span className="font-bold">My App</span>
                            </SidebarHeader>
                            <SidebarContent className="space-y-1">
                                <SidebarItem isActive>Dashboard</SidebarItem>
                                <SidebarItem>Analytics</SidebarItem>
                                <SidebarItem>Settings</SidebarItem>
                            </SidebarContent>
                            <SidebarFooter>
                                <div className="flex items-center gap-2">
                                    <Avatar className="h-8 w-8" fallback="U" />
                                    <span className="text-sm font-medium">User</span>
                                </div>
                            </SidebarFooter>
                        </Sidebar>
                        <div className="flex-1 bg-zinc-50/50 dark:bg-zinc-900/50 p-8 flex items-center justify-center text-zinc-400">
                            Main Content Area
                        </div>
                    </div>
                </div>
            </section>

            {/* Data Entry & Selection */}
            <section className="space-y-8">
                <h2 className="text-2xl font-bold tracking-tight">Data Entry & Selection</h2>
                <div className="grid gap-12 md:grid-cols-2">
                    <div className="space-y-6">
                        <h3 className="text-lg font-semibold border-b border-zinc-200 dark:border-zinc-800 pb-2">Calendar</h3>
                        <Calendar />
                    </div>
                    <div className="space-y-6">
                        <h3 className="text-lg font-semibold border-b border-zinc-200 dark:border-zinc-800 pb-2">Slider</h3>
                        <div className="space-y-8 py-4">
                            <Slider label="Volume" defaultValue={50} />
                            <Slider label="Opacity" defaultValue={80} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Feedback & Status */}
            <section className="space-y-8">
                <h2 className="text-2xl font-bold tracking-tight">Feedback & Status</h2>
                <div className="grid gap-12">

                    {/* Alerts */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold border-b border-zinc-200 dark:border-zinc-800 pb-2">Alerts</h3>
                        <div className="grid gap-4">
                            <Alert>
                                <AlertTitle>Heads up!</AlertTitle>
                                <AlertDescription>
                                    You can add components to your app using the cli.
                                </AlertDescription>
                            </Alert>
                            <Alert variant="destructive">
                                <AlertTitle>Error</AlertTitle>
                                <AlertDescription>
                                    Your session has expired. Please log in again.
                                </AlertDescription>
                            </Alert>
                            <Alert variant="success">
                                <AlertTitle>Success</AlertTitle>
                                <AlertDescription>
                                    Your changes have been saved successfully.
                                </AlertDescription>
                            </Alert>
                        </div>
                    </div>

                    {/* Avatars */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold border-b border-zinc-200 dark:border-zinc-800 pb-2">Avatars</h3>
                        <div className="flex gap-4 items-center">
                            <Avatar src="https://github.com/shadcn.png" alt="@shadcn" />
                            <Avatar fallback="JD" />
                            <Avatar fallback="T" className="bg-copper-100 text-copper-700" />
                        </div>
                    </div>

                    {/* Skeletons */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold border-b border-zinc-200 dark:border-zinc-800 pb-2">Skeleton</h3>
                        <div className="flex items-center space-x-4">
                            <Skeleton className="h-12 w-12 rounded-full" />
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-[250px]" />
                                <Skeleton className="h-4 w-[200px]" />
                            </div>
                        </div>
                    </div>

                    {/* Switch */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold border-b border-zinc-200 dark:border-zinc-800 pb-2">Switch</h3>
                        <div className="flex gap-8">
                            <Switch id="airplane-mode" label="Airplane Mode" />
                            <Switch id="notifications" label="Notifications" defaultChecked />
                        </div>
                    </div>
                </div>
            </section>

            {/* Buttons */}
            <section className="space-y-6">
                <h2 className="text-xl font-bold border-b border-zinc-200 dark:border-zinc-800 pb-2">Buttons</h2>
                <div className="flex flex-wrap gap-4 items-center">
                    <Button variant="primary">Primary Action</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="primary" disabled>Disabled</Button>
                </div>
                <div className="flex flex-wrap gap-4 items-center">
                    <Button size="sm">Small</Button>
                    <Button size="md">Medium</Button>
                    <Button size="lg">Large</Button>
                </div>
                <div className="flex flex-wrap gap-4 items-center">
                    <Button variant="primary" className="gap-2">
                        <Mail size={16} /> With Icon
                    </Button>
                    <Button variant="secondary" className="gap-2">
                        Next Step <ArrowRight size={16} />
                    </Button>
                </div>
            </section>

            {/* Badges */}
            <section className="space-y-6">
                <h2 className="text-xl font-bold border-b border-zinc-200 dark:border-zinc-800 pb-2">Badges</h2>
                <div className="flex flex-wrap gap-4">
                    <Badge variant="default">Default</Badge>
                    <Badge variant="secondary">Secondary</Badge>
                    <Badge variant="outline">Outline</Badge>
                    <Badge variant="destructive">Destructive</Badge>
                </div>
            </section>

            {/* Inputs */}
            <section className="space-y-6">
                <h2 className="text-xl font-bold border-b border-zinc-200 dark:border-zinc-800 pb-2">Inputs</h2>
                <div className="grid gap-6 max-w-sm">
                    <Input type="email" label="Email Address" placeholder="name@example.com" />
                    <Input type="password" label="Password" placeholder="••••••••" />
                    <Input disabled label="Disabled Input" placeholder="Cannot type here" />
                </div>
            </section>

            {/* Cards */}
            <section className="space-y-6">
                <h2 className="text-xl font-bold border-b border-zinc-200 dark:border-zinc-800 pb-2">Cards</h2>
                <div className="grid gap-6 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Account Settings</CardTitle>
                            <CardDescription>Manage your account preferences and settings.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-zinc-600 dark:text-zinc-400">
                                Your account is currently active. You can update your profile information below.
                            </p>
                        </CardContent>
                        <CardFooter className="justify-between">
                            <Button variant="ghost" size="sm">Cancel</Button>
                            <Button variant="primary" size="sm">Save Changes</Button>
                        </CardFooter>
                    </Card>

                    <Card className="flex items-center justify-center p-6 text-center border-dashed">
                        <div className="space-y-2">
                            <h3 className="font-semibold">No Projects</h3>
                            <p className="text-sm text-zinc-500">You haven't created any projects yet.</p>
                            <Button variant="secondary" className="mt-4">Create Project</Button>
                        </div>
                    </Card>
                </div>
            </section>

            {/* Example Form */}
            <section className="space-y-6">
                <h2 className="text-xl font-bold border-b border-zinc-200 dark:border-zinc-800 pb-2">Example: Authentication</h2>
                <Card className="max-w-md mx-auto">
                    <CardHeader className="space-y-1">
                        <CardTitle className="text-2xl">Create an account</CardTitle>
                        <CardDescription>
                            Enter your email below to create your account
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-4">
                        <div className="grid grid-cols-2 gap-6">
                            <Button variant="outline" className="w-full gap-2">
                                <Github size={16} /> Github
                            </Button>
                            <Button variant="outline" className="w-full gap-2">
                                Google
                            </Button>
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-zinc-200 dark:border-zinc-800" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-white px-2 text-zinc-500 dark:bg-zinc-950">Or continue with</span>
                            </div>
                        </div>
                        <Input id="email" type="email" label="Email" placeholder="m@example.com" />
                        <Input id="password" type="password" label="Password" />
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full">Create account</Button>
                    </CardFooter>
                </Card>
            </section>
        </div>
    );
}
