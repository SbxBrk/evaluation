
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
/abc?/musg;
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    ({})[44];
FuzzerInjectionPoint(5);
    "string" + ("0").__proto__;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f4();
FuzzerInjectionPoint(8);
f4();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);
const v14 = [-3.0,1.6143302367952102e+308,2.0,-3.0,1000000000.0,-378501.82420159027,4.0,1000000000.0,-436.6493832501486,2.0];
FuzzerInjectionPoint(12);
function* f15(a16, a17, a18) {
FuzzerInjectionPoint(13);
    const v19 = {};
FuzzerInjectionPoint(14);
    yield* v14;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
v14.splice();
FuzzerInjectionPoint(17);