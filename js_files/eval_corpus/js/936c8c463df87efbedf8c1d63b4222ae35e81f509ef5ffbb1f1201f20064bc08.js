
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[10,1073741825,16,-2,9007199254740992,-1,3];
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    a5 ?? a5;
FuzzerInjectionPoint(4);
    Int8Array * Int8Array;
FuzzerInjectionPoint(5);
    function f13(a14) {
FuzzerInjectionPoint(6);
        a14 + a14;
FuzzerInjectionPoint(7);
        function f21(a22, a23, a24) {
FuzzerInjectionPoint(8);
            try { a24(4, 4); } catch (e) {}
FuzzerInjectionPoint(9);
            const v38 = {

                [a22](a27, a28) {
FuzzerInjectionPoint(11);
                },

                p(a30, a31) {
FuzzerInjectionPoint(13);
                },

                [undefined](a33, a34, a35) {
FuzzerInjectionPoint(15);
                },

                set h(a37) {
FuzzerInjectionPoint(17);
                },

                [0]: 257,

            };
FuzzerInjectionPoint(20);
            function F39() {
FuzzerInjectionPoint(21);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(22);
            }
FuzzerInjectionPoint(23);
            ("b").localeCompare();
FuzzerInjectionPoint(24);
            class C43 extends F39 {

            }
FuzzerInjectionPoint(26);
            const v45 = {

                get e() {
FuzzerInjectionPoint(28);
                },

            };
FuzzerInjectionPoint(30);
        }
FuzzerInjectionPoint(31);
        f21();
FuzzerInjectionPoint(32);
        f21();
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    Array(f13).map(f13);
FuzzerInjectionPoint(35);
    class C50 {

    }
FuzzerInjectionPoint(37);
    C50.c;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
class C52 extends f3 {

}
FuzzerInjectionPoint(41);
new C52();
FuzzerInjectionPoint(42);
const v54 = new C52();
FuzzerInjectionPoint(43);
v54.constructor[1118926866];
FuzzerInjectionPoint(44);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(45);
f3();