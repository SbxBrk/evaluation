
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-9308,283881287,53356,59032,4294967296,443959202,-8,23537,-536870912,-1];
FuzzerInjectionPoint(2);
let v1;
FuzzerInjectionPoint(3);
try { v1 = v0.keys(); } catch (e) {}
FuzzerInjectionPoint(4);
function f2(a3, a4) {
FuzzerInjectionPoint(5);
    ("5").endsWith("5") || v1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(9);
        this.e();
FuzzerInjectionPoint(10);
        this.e();
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(12);
        f2();
FuzzerInjectionPoint(13);
    }

    e = f2;

}
FuzzerInjectionPoint(16);
new C8(v1, v0);