
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4005];
FuzzerInjectionPoint(2);
const v1 = [-2147483647,256,268435440,-1371073233,1024,536870887,536870887,902,-610577601,-999936224];
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    const v7 = new Proxy(v0, {});
FuzzerInjectionPoint(5);
    return v7;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v1.constructor = f2;
FuzzerInjectionPoint(8);
class C9 extends v1.constructor {

    1;

    #f;

}
FuzzerInjectionPoint(12);
new C9();