import { SaveTweetForm } from "../save-tweet-form";

export default function SaveTweetFormExample() {
  return (
    <div className="p-8 bg-background max-w-md">
      <SaveTweetForm
        onSave={(url, mintAsNFT) =>
          console.log("Save tweet:", { url, mintAsNFT })
        }
      />
    </div>
  );
}
