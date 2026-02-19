
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
    const v8 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(6);
    v8.reduceRight(f1);
FuzzerInjectionPoint(7);
    let v10 = -1.0;
FuzzerInjectionPoint(8);
    v10--;
FuzzerInjectionPoint(9);
    const v13 = BigInt(v10);
FuzzerInjectionPoint(10);
    switch (1073741824n % v13) {

        case v13:
FuzzerInjectionPoint(12);
            const v15 = {};
FuzzerInjectionPoint(13);
            break;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return v8;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v16 = f4();
FuzzerInjectionPoint(18);
f4(v16, f4, v16);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(20);
f4(v16, 1073741824n, 1073741824n);