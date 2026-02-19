
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v2 = [v0];
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    let [v6,v7,v8] = v2;
FuzzerInjectionPoint(5);
    return v7;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = f3(null, v2);
FuzzerInjectionPoint(8);
class C10 {

    constructor(a12, a13) {
FuzzerInjectionPoint(10);
        this.e();
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(12);
        f3(this, v0);
FuzzerInjectionPoint(13);
    }

    e = f3;

}
FuzzerInjectionPoint(16);
new C10(v9, v0);
FuzzerInjectionPoint(17);
const v20 = [122,null];
FuzzerInjectionPoint(18);
Reflect.apply(String.fromCodePoint, String, v20);