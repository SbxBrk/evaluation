
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
new C2();
FuzzerInjectionPoint(4);
new C2();
FuzzerInjectionPoint(5);
new C2();
FuzzerInjectionPoint(6);
class C6 {

}
FuzzerInjectionPoint(8);
[536870912,4];
FuzzerInjectionPoint(9);
Math.log2();
FuzzerInjectionPoint(10);
[-4.104799005713534e+307,-1000000000.0,4.0,1.5077532151773485e+308,-883337.9889076935,-1000.0,3.0,-4.0,3.0,1000.0];
FuzzerInjectionPoint(11);
[-9.033386936314313,-1000000000.0];
FuzzerInjectionPoint(12);
function f13() {
FuzzerInjectionPoint(13);
    function f15(a16, a17, a18) {
FuzzerInjectionPoint(14);
        class C20 {

            m(a22, a23) {
FuzzerInjectionPoint(16);
            }

            static [512] = 16;

        }
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    f15(f15(), 512, 512);
FuzzerInjectionPoint(21);
    [];
FuzzerInjectionPoint(22);
    const v29 = [];
FuzzerInjectionPoint(23);
    function F30(a32) {
FuzzerInjectionPoint(24);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(25);
        this.d = v29;
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    const v33 = new F30();
FuzzerInjectionPoint(28);
    v33?.valueOf;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f13();
FuzzerInjectionPoint(31);
f13();
FuzzerInjectionPoint(32);
const v40 = new Float32Array();
FuzzerInjectionPoint(33);
v40.indexOf();
FuzzerInjectionPoint(34);
const v42 = {};
FuzzerInjectionPoint(35);
const v43 = { a: -163530867 };
FuzzerInjectionPoint(36);
%OptimizeMaglevOnNextCall(f13);
FuzzerInjectionPoint(37);
f13();