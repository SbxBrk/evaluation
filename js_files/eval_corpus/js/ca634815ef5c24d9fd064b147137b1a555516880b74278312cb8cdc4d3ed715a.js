
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(1401);
FuzzerInjectionPoint(2);
const v3 = v2[281];
FuzzerInjectionPoint(3);
let v4 = 257;
FuzzerInjectionPoint(4);
v4--;
FuzzerInjectionPoint(5);
const v6 = [257,257,9007199254740990,-44921,-128,-1583088825,1000,-36072,16,-36434];
FuzzerInjectionPoint(6);
v6[257] = v3;
FuzzerInjectionPoint(7);
function f7() {
FuzzerInjectionPoint(8);
    function f8(a9) {
FuzzerInjectionPoint(9);
        let v10 = v6[v4];
FuzzerInjectionPoint(10);
        v10--;
FuzzerInjectionPoint(11);
        return v6 != v10;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f8();
FuzzerInjectionPoint(14);
    %OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(15);
    return f7;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v14 = f7.apply();
FuzzerInjectionPoint(18);
v14(v14);
FuzzerInjectionPoint(19);
f7();
FuzzerInjectionPoint(20);