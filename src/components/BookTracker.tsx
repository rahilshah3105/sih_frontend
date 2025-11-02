import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Input } from "./ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Label } from "./ui/label";
import { BookOpen, Plus, Star, Calendar } from "lucide-react";

interface Book {
  id: number;
  title: string;
  author: string;
  status: 'reading' | 'completed' | 'want-to-read';
  progress: number;
  pages: number;
  rating?: number;
  startDate?: string;
  completedDate?: string;
  category: string;
}

export function BookTracker() {
  const [books, setBooks] = useState<Book[]>([
    {
      id: 1,
      title: "Clean Code",
      author: "Robert C. Martin",
      status: "completed",
      progress: 100,
      pages: 464,
      rating: 5,
      startDate: "2024-01-15",
      completedDate: "2024-02-10",
      category: "Programming"
    },
    {
      id: 2,
      title: "Design Patterns",
      author: "Gang of Four",
      status: "reading",
      progress: 65,
      pages: 395,
      startDate: "2024-02-15",
      category: "Programming"
    },
    {
      id: 3,
      title: "The Pragmatic Programmer",
      author: "Andrew Hunt",
      status: "want-to-read",
      progress: 0,
      pages: 352,
      category: "Programming"
    },
    {
      id: 4,
      title: "Introduction to Algorithms",
      author: "Thomas H. Cormen",
      status: "reading",
      progress: 30,
      pages: 1312,
      startDate: "2024-03-01",
      category: "Computer Science"
    }
  ]);

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'reading': return 'bg-blue-100 text-blue-800';
      case 'want-to-read': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const stats = {
    totalBooks: books.length,
    completed: books.filter(b => b.status === 'completed').length,
    reading: books.filter(b => b.status === 'reading').length,
    wantToRead: books.filter(b => b.status === 'want-to-read').length,
    totalPages: books.reduce((sum, book) => sum + (book.status === 'completed' ? book.pages : Math.floor(book.pages * book.progress / 100)), 0)
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Book Tracker</h1>
          <p className="text-muted-foreground">Track your reading progress and build your knowledge library.</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Book
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Book</DialogTitle>
              <DialogDescription>Add a new book to your reading list.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" placeholder="Enter book title" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="author">Author</Label>
                <Input id="author" placeholder="Enter author name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pages">Total Pages</Label>
                <Input id="pages" type="number" placeholder="Enter total pages" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Input id="category" placeholder="Enter category" />
              </div>
              <Button className="w-full" onClick={() => setIsAddDialogOpen(false)}>
                Add Book
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <BookOpen className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-sm text-muted-foreground">Total Books</p>
                <p className="text-2xl font-bold">{stats.totalBooks}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Star className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold">{stats.completed}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <BookOpen className="h-5 w-5 text-yellow-500" />
              <div>
                <p className="text-sm text-muted-foreground">Reading</p>
                <p className="text-2xl font-bold">{stats.reading}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-purple-500" />
              <div>
                <p className="text-sm text-muted-foreground">Pages Read</p>
                <p className="text-2xl font-bold">{stats.totalPages}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Books List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.map((book) => (
          <Card key={book.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <Badge className={getStatusColor(book.status)}>
                  {book.status.replace('-', ' ')}
                </Badge>
                <Badge variant="outline">{book.category}</Badge>
              </div>
              <CardTitle className="text-lg">{book.title}</CardTitle>
              <CardDescription>by {book.author}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Progress</span>
                  <span>{book.progress}%</span>
                </div>
                <Progress value={book.progress} />
              </div>
              
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>{Math.floor(book.pages * book.progress / 100)} / {book.pages} pages</span>
                {book.rating && (
                  <div className="flex items-center">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                    <span>{book.rating}/5</span>
                  </div>
                )}
              </div>
              
              {book.startDate && (
                <p className="text-xs text-muted-foreground">
                  Started: {new Date(book.startDate).toLocaleDateString()}
                </p>
              )}
              
              {book.completedDate && (
                <p className="text-xs text-muted-foreground">
                  Completed: {new Date(book.completedDate).toLocaleDateString()}
                </p>
              )}
              
              <div className="flex space-x-2">
                <Button size="sm" variant="outline" className="flex-1">
                  Update Progress
                </Button>
                {book.status === 'completed' && (
                  <Button size="sm" variant="outline">
                    Rate
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}