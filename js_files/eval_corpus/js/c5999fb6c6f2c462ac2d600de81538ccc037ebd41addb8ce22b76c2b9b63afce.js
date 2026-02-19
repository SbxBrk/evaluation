
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 7;
FuzzerInjectionPoint(2);
[];
FuzzerInjectionPoint(3);
function f8(a9, a10) {
FuzzerInjectionPoint(4);
    const v11 = { [617793088]: a10 };
FuzzerInjectionPoint(5);
    v11.g = v11;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
for (let v12 = 0; v12 < 100; v12++) {
FuzzerInjectionPoint(8);
    f8();
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f14() {
FuzzerInjectionPoint(11);
    if (NaN !== "bigint") {
FuzzerInjectionPoint(12);
    } else {
FuzzerInjectionPoint(13);
        v0 = 4275;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f14();
FuzzerInjectionPoint(17);
f14();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f14);
FuzzerInjectionPoint(19);
f14();
FuzzerInjectionPoint(20);