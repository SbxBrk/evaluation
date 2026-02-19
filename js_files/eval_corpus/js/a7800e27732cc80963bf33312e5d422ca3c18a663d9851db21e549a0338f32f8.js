
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.g = 4294967296;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = new F0();
FuzzerInjectionPoint(6);
const v4 = new F0();
FuzzerInjectionPoint(7);
new F0();
FuzzerInjectionPoint(8);
/3s(\2)(\1)/vsiy;
FuzzerInjectionPoint(9);
/s/dvsiy;
FuzzerInjectionPoint(10);
v4?.constructor;
FuzzerInjectionPoint(11);
try { (4294967296).toExponential(); } catch (e) {}
FuzzerInjectionPoint(12);
function F15() {
FuzzerInjectionPoint(13);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
    this.a = 1925779716;
FuzzerInjectionPoint(15);
    class C19 {

    }
FuzzerInjectionPoint(17);
    let v20;
FuzzerInjectionPoint(18);
    try { v20 = new C19(); } catch (e) {}
FuzzerInjectionPoint(19);
    const v23 = Array();
FuzzerInjectionPoint(20);
    function f24() {
FuzzerInjectionPoint(21);
        function f25(a26, a27, a28) {
FuzzerInjectionPoint(22);
            Array * 23588;
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
        try { v23(); } catch (e) {}
FuzzerInjectionPoint(25);
        class C32 {

            [v20] = f25;

            [0.6605149937330983];

            static [v3] = f24;

        }
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    f24();
FuzzerInjectionPoint(32);
    %OptimizeMaglevOnNextCall(f24);
FuzzerInjectionPoint(33);
    this.e = 1925779716;
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
const v34 = new F15();
FuzzerInjectionPoint(36);
new F15();
FuzzerInjectionPoint(37);
new F15();
FuzzerInjectionPoint(38);
class C43 extends Array {

    get g() {
FuzzerInjectionPoint(40);
        try { (-9007199254740991).call(29); } catch (e) {}
FuzzerInjectionPoint(41);
        -13 >> -11;
FuzzerInjectionPoint(42);
        Math.atanh();
FuzzerInjectionPoint(43);
    }

}
FuzzerInjectionPoint(45);
try { (0.006747058553866703).concat(v34); } catch (e) {}
FuzzerInjectionPoint(46);
function f55(a56) {
FuzzerInjectionPoint(47);
    const v57 = [65537,5115,2147483647,64,-256,-9223372036854775807,-268435456,0];
FuzzerInjectionPoint(48);
    [43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];
FuzzerInjectionPoint(49);
    class C61 {

        static #o(a63, a64, a65, a66) {
FuzzerInjectionPoint(51);
            return v57;
FuzzerInjectionPoint(52);
        }

        9 = 4294967295n;

        static 9 = C43;

        static 6 = v57;

    }
FuzzerInjectionPoint(57);
    new C61();
FuzzerInjectionPoint(58);
    const v68 = new C61();
FuzzerInjectionPoint(59);
    const v69 = %WasmArray();
FuzzerInjectionPoint(60);
    let v70 = 0;
FuzzerInjectionPoint(61);
    while (v70 < 9) {
FuzzerInjectionPoint(62);
        new Array(36);
FuzzerInjectionPoint(63);
        function F76(a78, a79, a80) {
FuzzerInjectionPoint(64);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(65);
            this.c = F76;
FuzzerInjectionPoint(66);
            this.a = 1137335585n;
FuzzerInjectionPoint(67);
        }
FuzzerInjectionPoint(68);
        new F76(C43, 4294967295n, v69);
FuzzerInjectionPoint(69);
        new F76(v68, v69, C43);
FuzzerInjectionPoint(70);
        v70++;
FuzzerInjectionPoint(71);
    }
FuzzerInjectionPoint(72);
    return a56;
FuzzerInjectionPoint(73);
}
FuzzerInjectionPoint(74);
f55.e = f55;