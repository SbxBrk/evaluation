
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
class C3 extends C1 {

    constructor(a5, a6) {
FuzzerInjectionPoint(5);
        super();
FuzzerInjectionPoint(6);
        try {
FuzzerInjectionPoint(7);
            Object.defineProperty(([4,-61572,9,1957989437,1073741824,128,-2]).__proto__, 0, { enumerable: true, value: a6 });
FuzzerInjectionPoint(8);
        } catch(e9) {
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
new C3(C1, -2.0);
FuzzerInjectionPoint(13);
new C3(C1, 9n);