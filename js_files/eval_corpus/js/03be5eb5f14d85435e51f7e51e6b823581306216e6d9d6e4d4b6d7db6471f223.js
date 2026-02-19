
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -53934n;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [-1000000000000.0,-1000000.0,-1.4219258117165311e+308];
FuzzerInjectionPoint(5);
function f3(a4, a5) {
FuzzerInjectionPoint(6);
    return 9007199254740992n * 9007199254740992n;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v2[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(9);
const v12 = {

    toString(a11) {
FuzzerInjectionPoint(11);
        return a11 *= v2;
FuzzerInjectionPoint(12);
    },

};
FuzzerInjectionPoint(14);
v12[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(15);
v12.toString(v12);