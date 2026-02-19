
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(1401);
FuzzerInjectionPoint(2);
const v3 = v2[281];
FuzzerInjectionPoint(3);
const v5 = [257,257,9007199254740990,-44921,-128,-1583088825,1000,-36072,16,-36434];
FuzzerInjectionPoint(4);
v5[257] = v3;
FuzzerInjectionPoint(5);
function f6() {
FuzzerInjectionPoint(6);
    function f7(a8) {
FuzzerInjectionPoint(7);
        v5 != v5[257];
FuzzerInjectionPoint(8);
        return f6;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f7();
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(12);
    return f6;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f6.apply();
FuzzerInjectionPoint(15);
f6();
FuzzerInjectionPoint(16);
f6();
FuzzerInjectionPoint(17);