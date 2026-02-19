
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(2);
    function F0() {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v2 = new F0();
FuzzerInjectionPoint(6);
    for (let i4 = 0;

        (() => {
FuzzerInjectionPoint(8);
            const v6 = i4 < 9;
FuzzerInjectionPoint(9);
            typeof i4 === "bigint";
FuzzerInjectionPoint(10);
            return v6;
FuzzerInjectionPoint(11);
        })();

        i4++) {
FuzzerInjectionPoint(13);
        try { v2(); } catch (e) {}
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
class C15 {

}
FuzzerInjectionPoint(18);
const v27 = {

    ["a"](a17, a18, a19, a20) {
FuzzerInjectionPoint(20);
        const v21 = (a22, a23, a24) => {
FuzzerInjectionPoint(21);
        };
FuzzerInjectionPoint(22);
        function f25(a26) {
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
    },

};
FuzzerInjectionPoint(26);
let v28 = 0;
FuzzerInjectionPoint(27);
v28++;