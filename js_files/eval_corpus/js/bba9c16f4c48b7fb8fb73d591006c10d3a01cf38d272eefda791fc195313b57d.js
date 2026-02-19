
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [7,-2147483648,-1709638802,1369172756,-12,512];
FuzzerInjectionPoint(2);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(3);
    typeof v1;
FuzzerInjectionPoint(4);
    eval();
FuzzerInjectionPoint(5);
    `source${-4294967296}isExtensible${eval}number`;
FuzzerInjectionPoint(6);
    eval();
FuzzerInjectionPoint(7);
    return f7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f7(f7, f7, 581);
FuzzerInjectionPoint(10);
const v20 = f7(581, 581, 3);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(v20);
FuzzerInjectionPoint(12);
v20(581, v1, v1);
FuzzerInjectionPoint(13);