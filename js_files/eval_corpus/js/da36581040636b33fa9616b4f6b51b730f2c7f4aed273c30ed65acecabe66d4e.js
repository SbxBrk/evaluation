
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Date();
FuzzerInjectionPoint(2);
v3.setSeconds();
FuzzerInjectionPoint(3);
let v7 = {};
FuzzerInjectionPoint(4);
function f8() {
FuzzerInjectionPoint(5);
    const v9 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(6);
    const v10 = [54984];
FuzzerInjectionPoint(7);
    v9.concat(...v10, ...v10);
FuzzerInjectionPoint(8);
    for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(9);
        v7--;
FuzzerInjectionPoint(10);
        function f14(a15, a16, a17) {
FuzzerInjectionPoint(11);
            return f14;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f8();
FuzzerInjectionPoint(16);
f8();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(18);
f8();
FuzzerInjectionPoint(19);