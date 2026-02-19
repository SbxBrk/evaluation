
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 5.786722940331304;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [3.0,-1.7091760072379147e+308,-0.600080135423779,-4.0,2.220446049250313e-16,-2.2250738585072014e-308];
FuzzerInjectionPoint(5);
function f3() {
FuzzerInjectionPoint(6);
    const v14 = {

        o(a5) {
FuzzerInjectionPoint(8);
            for (let i7 = 0;

                2;

                (() => {
FuzzerInjectionPoint(11);
                    super[5.786722940331304] = v2;
FuzzerInjectionPoint(12);
                    Object.defineProperty(v2, "length", { configurable: true, enumerable: true, set: f1 });
FuzzerInjectionPoint(13);
                })()) {
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            return this;
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    return v14;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
class C15 extends f3 {

}
FuzzerInjectionPoint(22);
const v17 = new C15();
FuzzerInjectionPoint(23);
try { v17.o(); } catch (e) {}