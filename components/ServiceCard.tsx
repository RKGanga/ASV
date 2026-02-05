type ServiceCardProps = {
  title: string;
  description: string;
  icon: string;
};

const ServiceCard = ({ title, description, icon }: ServiceCardProps) => {
  return (
    <div className="card flex h-full flex-col gap-4 p-6">
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-steel text-lg text-accent">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-ink">{title}</h3>
      <p className="text-sm text-slate/75">{description}</p>
    </div>
  );
};

export default ServiceCard;
