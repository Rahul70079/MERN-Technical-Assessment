const ReferralNode = ({ referral }) => {
  const children = referral.referrals || [];

  return (
    <li>
      <div className="tree-node">
        <strong>{referral.fullName}</strong>
        <span>{referral.email}</span>
        <small>{referral.referralCode}</small>
      </div>
      {children.length > 0 && (
        <ul>
          {children.map((child) => (
            <ReferralNode referral={child} key={child._id} />
          ))}
        </ul>
      )}
    </li>
  );
};

const ReferralTree = ({ tree, directReferrals = [] }) => {
  const referrals = tree?.referrals || [];

  return (
    <section className="panel referral-panel">
      <div className="panel-heading">
        <h2>Referral Tree</h2>
        <span>{directReferrals.length} direct</span>
      </div>

      {tree?.user && (
        <div className="root-user">
          <strong>{tree.user.fullName}</strong>
          <span>{tree.user.referralCode}</span>
        </div>
      )}

      {referrals.length ? (
        <ul className="referral-tree">
          {referrals.map((referral) => (
            <ReferralNode referral={referral} key={referral._id} />
          ))}
        </ul>
      ) : (
        <div className="empty-tree">No referral hierarchy found.</div>
      )}
    </section>
  );
};

export default ReferralTree;
