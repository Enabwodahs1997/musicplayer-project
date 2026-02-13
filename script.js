class Node {
  constructor(value) {
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}

class DoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.current = null;
    this.length = 0;
  }

  append(value) {
    const node = new Node(value);

    if (!this.head) {
      this.head = node;
      this.tail = node;
      this.current = node;
    } else {
      node.prev = this.tail;
      this.tail.next = node;
      this.tail = node;
    }

    this.length += 1;
    return node;
  }

  moveNext() {
    if (!this.current) {
      return null;
    }

    this.current = this.current.next ? this.current.next : this.head;
    return this.current;
  }

  movePrev() {
    if (!this.current) {
      return null;
    }

    this.current = this.current.prev ? this.current.prev : this.tail;
    return this.current;
  }

  getCurrent() {
    return this.current ? this.current.value : null;
  }
}

const playlist = new DoublyLinkedList();

[
  "Starlight Avenue",
  "Midnight Cinema",
  "Echoes in Amber",
  "Neon Tide",
  "Falling Satellites",
].forEach((title) => playlist.append(title));

let isPlaying = false;

const statusText = document.getElementById("statusText");
const prevBtn = document.getElementById("prevBtn");
const playBtn = document.getElementById("playBtn");
const nextBtn = document.getElementById("nextBtn");

function getStatusLabel() {
  const title = playlist.getCurrent() || "No songs";
  return isPlaying ? `Playing: ${title}` : `Paused: ${title}`;
}

function render() {
  statusText.textContent = getStatusLabel();
  playBtn.textContent = isPlaying ? "Pause" : "Play";
}

function handleNext() {
  playlist.moveNext();
  render();
}

function handlePrev() {
  playlist.movePrev();
  render();
}

function handlePlayToggle() {
  isPlaying = !isPlaying;
  render();
}

prevBtn.addEventListener("click", handlePrev);
nextBtn.addEventListener("click", handleNext);
playBtn.addEventListener("click", handlePlayToggle);

render();
