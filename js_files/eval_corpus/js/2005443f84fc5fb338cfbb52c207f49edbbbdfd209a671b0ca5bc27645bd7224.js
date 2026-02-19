
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = [-2.2250738585072014e-308];
FuzzerInjectionPoint(2);
["2",v6,v6,"e",0.0,"2"];
FuzzerInjectionPoint(3);
[-8.331216696018942,-8.331216696018942,-2.2250738585072014e-308];
FuzzerInjectionPoint(4);
["b",v6,-2.2250738585072014e-308,0.0,-2.2250738585072014e-308];
FuzzerInjectionPoint(5);
function F10() {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
let v12 = new F10();
FuzzerInjectionPoint(9);
function F13() {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
    class C15 {

    }
FuzzerInjectionPoint(13);
    function f16() {
FuzzerInjectionPoint(14);
        function f17(a18, a19, a20) {
FuzzerInjectionPoint(15);
            let v21 = 0;
FuzzerInjectionPoint(16);
            new Proxy(v6, {}, Proxy);
FuzzerInjectionPoint(17);
            v21++;
FuzzerInjectionPoint(18);
            for (let v28 = 0; v28 < 5; v28++) {
FuzzerInjectionPoint(19);
            }
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        class C29 {

            [C15] = f17;

            static [v12] = f16;

        }
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    f16();
FuzzerInjectionPoint(27);
    %OptimizeMaglevOnNextCall(f16);
FuzzerInjectionPoint(28);
    v12 ^= this;
FuzzerInjectionPoint(29);
    C15.__proto__ = 0.0;
FuzzerInjectionPoint(30);
    [268435440,3,4];
FuzzerInjectionPoint(31);
    [-536870912,65535,3,6,256];
FuzzerInjectionPoint(32);
    [14050,29657];
FuzzerInjectionPoint(33);
    const v36 = new Uint8Array(809, 809, 809);
FuzzerInjectionPoint(34);
    function f37(a38) {
FuzzerInjectionPoint(35);
        v36[809];
FuzzerInjectionPoint(36);
        return this.isNaN();
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    %OptimizeFunctionOnNextCall(f37);
FuzzerInjectionPoint(39);
    f37();
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
new F13();
FuzzerInjectionPoint(42);
const v44 = new F13();
FuzzerInjectionPoint(43);
new F13(v44, "2");
FuzzerInjectionPoint(44);
const v47 = Symbol.dispose;
FuzzerInjectionPoint(45);
const v49 = {

    [v47]() {
FuzzerInjectionPoint(47);
    },

};