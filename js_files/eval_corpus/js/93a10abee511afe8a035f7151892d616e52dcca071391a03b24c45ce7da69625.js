
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = ("toPrimitive").__proto__;
FuzzerInjectionPoint(2);
/\P{Any}/mdvgi;
FuzzerInjectionPoint(3);
function f7() {
FuzzerInjectionPoint(4);
    try { Uint8ClampedArray(v5); } catch (e) {}
FuzzerInjectionPoint(5);
    return f7;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v11 = f7();
FuzzerInjectionPoint(8);
f7();
FuzzerInjectionPoint(9);
const v14 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(10);
function f17(a18, a19) {
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(12);
    v11();
FuzzerInjectionPoint(13);
    return a19;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
v14.toString = f17;
FuzzerInjectionPoint(16);
class C21 extends Set {

    [v14] = v14;

}