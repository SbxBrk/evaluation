
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.a = 4294967296;
FuzzerInjectionPoint(4);
    this.h = 4294967296;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F0();
FuzzerInjectionPoint(7);
new F0();
FuzzerInjectionPoint(8);
const v5 = /3s(\2)(\1)/vsiy;
FuzzerInjectionPoint(9);
let v6 = 0.006747058553866703;
FuzzerInjectionPoint(10);
({"h":v6,} = v5);
FuzzerInjectionPoint(11);
function F7() {
FuzzerInjectionPoint(12);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
    class C10 {

    }
FuzzerInjectionPoint(15);
    const v11 = new C10();
FuzzerInjectionPoint(16);
    const v14 = Array();
FuzzerInjectionPoint(17);
    function f15() {
FuzzerInjectionPoint(18);
        function f16(a17) {
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        function f18(a19, a20, a21) {
FuzzerInjectionPoint(21);
            const v23 = f16 * 23588;
FuzzerInjectionPoint(22);
            v23 ** v23;
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
        const v25 = f18();
FuzzerInjectionPoint(25);
        try { v14(); } catch (e) {}
FuzzerInjectionPoint(26);
        class C27 {

            [v11] = v25;

            static [Float32Array] = f15;

        }
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    f15();
FuzzerInjectionPoint(32);
    f15();
FuzzerInjectionPoint(33);
    %OptimizeMaglevOnNextCall(f15);
FuzzerInjectionPoint(34);
    this.e = 1925779716;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
new F7();
FuzzerInjectionPoint(37);
new F7();
FuzzerInjectionPoint(38);
new F7();
FuzzerInjectionPoint(39);
class C36 extends Array {

    get g() {
FuzzerInjectionPoint(41);
    }

}
FuzzerInjectionPoint(43);
const v40 = new C36();
FuzzerInjectionPoint(44);
v40.concat();