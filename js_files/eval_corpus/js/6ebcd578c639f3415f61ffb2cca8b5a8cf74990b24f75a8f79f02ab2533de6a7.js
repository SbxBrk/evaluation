
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [268435456,2080987258,-2147483647,-65535,-15,-2,694428412,-1712967679,-608];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    [3.0,-1000000000000.0,6.658081181131216e+307,-Infinity,6.207319563750801,-1.0,1.0,0.7162740232326699];
FuzzerInjectionPoint(4);
    [f2];
FuzzerInjectionPoint(5);
    const v5 = ["boolean",f2];
FuzzerInjectionPoint(6);
    v1[268435440];
FuzzerInjectionPoint(7);
    const v7 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(8);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(9);
        v7[v8];
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return v5;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);