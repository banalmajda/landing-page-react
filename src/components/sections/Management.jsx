import { Card, HeaderCard, ContentCard, FooterCard } from "../ui/Card";
import Membership from "../icons/Membership";
import National from "../icons/National";
import Clubs from "../icons/Clubs";

export default function Management() {
  return (
    <section className="container mx-auto p-10 ">
      <div className="text-center  w-3/4 mx-auto">
        <h2 className="text-5xl font-bold px-20 mb-4">
          Manage your entire community in a single system
        </h2>
        <p>Who is Nextcent suitable for?</p>
      </div>

      <div className="mt-10 flex  justify-between">
        <Card>
          <HeaderCard>
            <div>
              <Membership />
            </div>
          </HeaderCard>
          <ContentCard>
            <h3>Membership Organisations</h3>
          </ContentCard>
          <FooterCard />
        </Card>
        <Card>
          <HeaderCard>
            <div>
              <National />
            </div>
          </HeaderCard>

          <ContentCard>
            <h3>National Associations</h3>
          </ContentCard>

          <FooterCard />
        </Card>

        <Card>
          <HeaderCard>
            <div>
              <Clubs />
            </div>
          </HeaderCard>
          <ContentCard>
            <h3>Clubs And Groups</h3>
          </ContentCard>

          <FooterCard />
        </Card>
      </div>
    </section>
  );
}
