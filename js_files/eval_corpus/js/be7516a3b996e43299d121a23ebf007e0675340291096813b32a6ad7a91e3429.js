
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.29320029455058827,169.47044626769048,293.3291998537377,-1.7976931348623157e+308,2.220446049250313e-16,1.7112838441019946e+308,918.5317832226006];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
        function f6() {
FuzzerInjectionPoint(5);
            for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        const v8 = f6();
FuzzerInjectionPoint(9);
        f6();
FuzzerInjectionPoint(10);
        return v8;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v13 = new Worker(f2, { type: "function" });
FuzzerInjectionPoint(13);
    v13.getMessage();
FuzzerInjectionPoint(14);
    return f1;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
v0.valueOf = f1;
FuzzerInjectionPoint(17);
try { (4294967296).toPrecision(v0); } catch (e) {}
FuzzerInjectionPoint(18);