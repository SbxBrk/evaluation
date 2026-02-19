
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new WeakMap();
FuzzerInjectionPoint(2);
class C6 {

    #o(a8, a9) {
FuzzerInjectionPoint(4);
    }

    o(a11, a12, a13, a14) {
FuzzerInjectionPoint(6);
        for (const v15 in 10000) {
FuzzerInjectionPoint(7);
            Object.defineProperty(this, 6, { configurable: true, enumerable: true, value: v15 });
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        v3[536870888](9007199254740990);
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
for (const v19 of "execution") {
FuzzerInjectionPoint(13);
    gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
function f25() {
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
class C26 {

}
FuzzerInjectionPoint(19);
function F28(a30, a31) {
FuzzerInjectionPoint(20);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(21);
}