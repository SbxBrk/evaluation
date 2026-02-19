
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 extends f0 {

    constructor(a3, a4) {
FuzzerInjectionPoint(6);
        super();
FuzzerInjectionPoint(7);
        function F5() {
FuzzerInjectionPoint(8);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
            this.b = 268435456;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        class C8 extends F5 {

        }
FuzzerInjectionPoint(13);
        const v9 = new C8();
FuzzerInjectionPoint(14);
        JSON.toJSON = v9;
FuzzerInjectionPoint(15);
        JSON.parse(JSON.stringify(JSON));
FuzzerInjectionPoint(16);
    }

}
FuzzerInjectionPoint(18);
new C1();
FuzzerInjectionPoint(19);
new C1();