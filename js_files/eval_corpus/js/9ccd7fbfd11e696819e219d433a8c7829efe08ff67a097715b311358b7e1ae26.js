
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[3,127,-2147483649,-12,275470390,256,-4294967295];
FuzzerInjectionPoint(2);
function F2(a4, a5, a6) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    function f7() {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f8(a9) {
FuzzerInjectionPoint(7);
        for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(8);
            with (/\11/msgiy) {
FuzzerInjectionPoint(9);
                for (let v11 = 0; v11 < 12; v11++) {
FuzzerInjectionPoint(10);
                    try { a5(); } catch (e) {}
FuzzerInjectionPoint(11);
                    f7();
FuzzerInjectionPoint(12);
                }
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    Object.defineProperty(this, "a", { configurable: true, enumerable: true, get: f7, set: f8 });
FuzzerInjectionPoint(17);
    this.a = a4;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
new F2();
FuzzerInjectionPoint(20);