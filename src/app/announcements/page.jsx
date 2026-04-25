import { AnnouncementCard } from '@/components/announcements/AnnouncementCard';

export default function AnnouncementsPage() {
  const dummyAnnouncements = [
    {
      id: 1,
      title: "Fire & Ice Website Launched",
      date: "August 15, 2026",
      category: "Campaign Update",
      content: "We've officially launched the Fire & Ice anonymous feedback platform! You can now submit concerns and suggestions without logging in. This is just the first step in our commitment to transparency.",
      status: "New"
    },
    {
      id: 2,
      title: "Discussion on Canteen Menus",
      date: "August 12, 2026",
      category: "Action Update",
      content: "Following multiple suggestions through our beta feedback form, we've drafted a proposal for healthier and more diverse canteen options. We will present this to the administration next week.",
    }
  ];

  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <h1 className="text-4xl font-bold mb-6 text-center">Announcements</h1>
      <p className="text-center text-gray-600 mb-12">
        Stay updated on campaign progress, school news, and actions taken based on your feedback.
      </p>
      
      <div className="space-y-6">
        {dummyAnnouncements.map(announcement => (
          <AnnouncementCard key={announcement.id} {...announcement} />
        ))}
      </div>
    </div>
  );
}
