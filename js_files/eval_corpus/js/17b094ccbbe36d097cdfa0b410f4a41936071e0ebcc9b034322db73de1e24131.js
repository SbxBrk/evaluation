
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [1421593083,536870912,-4294967296,4294967297,-12752];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    for (let i7 = 0, i8 = 10;

        (() => {
FuzzerInjectionPoint(5);
            let v9 = --v0;
FuzzerInjectionPoint(6);
            v9++;
FuzzerInjectionPoint(7);
            return i7 < i8;
FuzzerInjectionPoint(8);
        })();

        (() => {
FuzzerInjectionPoint(10);
            i7++;
FuzzerInjectionPoint(11);
            for (const v15 of "m") {
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
        })()) {
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return "m";
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
class C18 {

    constructor(a20, a21) {
FuzzerInjectionPoint(19);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(20);
        f1();
FuzzerInjectionPoint(21);
    }

}
FuzzerInjectionPoint(23);
new C18(C18, f1);
FuzzerInjectionPoint(24);
new C18();