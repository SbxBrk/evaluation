
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    constructor(a5) {
FuzzerInjectionPoint(3);
        a5--;
FuzzerInjectionPoint(4);
        1073741825n == this;
FuzzerInjectionPoint(5);
        this[48] = a5;
FuzzerInjectionPoint(6);
    }

    static [1073741824n];

}
FuzzerInjectionPoint(9);
new C3(1073741825n);
FuzzerInjectionPoint(10);
class C9 extends C3 {

    set b(a11) {
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
new C9();
FuzzerInjectionPoint(15);
("NFKC")[1];
FuzzerInjectionPoint(16);
("function").normalize("NFKC");