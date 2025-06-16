import React from 'react';

interface MetaTagsProps {
    data: {
        title: string
        description: string;
    }
}

export const MetaTags: React.FC<MetaTagsProps> = ({ data }) => {
  return (
      <>
      <title>{data?.title}</title>
      <meta name="description" content={data?.description} />
      <meta property="og:title" content={data?.title} />
      <meta property="og:description" content={data?.description} />
      <meta name="twitter:title" content={data?.title} />
      <meta name="twitter:description" content={data?.description} />
      </>
  );
}; 