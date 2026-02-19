
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = { construct: f0 };
FuzzerInjectionPoint(5);
function f2() {
FuzzerInjectionPoint(6);
    return f2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C3 extends f2 {

    constructor(a5, a6) {
FuzzerInjectionPoint(10);
        super();
FuzzerInjectionPoint(11);
        function F7() {
FuzzerInjectionPoint(12);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        class C9 extends F7 {

        }
FuzzerInjectionPoint(16);
        const v10 = new C9();
FuzzerInjectionPoint(17);
        JSON.MIN_VALUE = v10;
FuzzerInjectionPoint(18);
        JSON.parse(JSON.stringify(JSON));
FuzzerInjectionPoint(19);
    }

}
FuzzerInjectionPoint(21);
new C3(f2, C3);