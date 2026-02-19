
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -959665955;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(5);
    return f2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(8);
function F11(a13, a14, a15, a16) {
FuzzerInjectionPoint(9);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
    a15++;
FuzzerInjectionPoint(11);
    ++a15;
FuzzerInjectionPoint(12);
    ("pv").constructor.fromCharCode(-536870912, 4294967296, F11, a16, a15, f2).normalize();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
new F11(F11, 5, 3953);
FuzzerInjectionPoint(15);