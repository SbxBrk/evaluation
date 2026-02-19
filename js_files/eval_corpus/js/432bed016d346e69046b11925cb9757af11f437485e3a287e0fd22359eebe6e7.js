
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigInt64Array(64, 64, BigInt64Array);
FuzzerInjectionPoint(2);
new Float64Array(206, 256);
FuzzerInjectionPoint(3);
/(?:a?)+(?!\1(a\1)\1)\1/dvs;
FuzzerInjectionPoint(4);
/\p{gc=Nd}(\1a)w(?<a>)(.3a||bc)/ugi;
FuzzerInjectionPoint(5);
/v[\cA]UO/mviy;
FuzzerInjectionPoint(6);
function f11() {
FuzzerInjectionPoint(7);
    const v12 = [-268435456,12,268435439,14141,19968442,64,56122303,7];
FuzzerInjectionPoint(8);
    for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(9);
        const v14 = v12[v13];
FuzzerInjectionPoint(10);
        v14 ^ v14;
FuzzerInjectionPoint(11);
        let v16 = v14 ^ v14;
FuzzerInjectionPoint(12);
        v16++;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f11();
FuzzerInjectionPoint(16);
f11();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(18);
f11();
FuzzerInjectionPoint(19);