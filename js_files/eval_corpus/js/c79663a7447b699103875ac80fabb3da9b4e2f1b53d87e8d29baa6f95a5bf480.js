
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.a = 2147483647;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = new F0();
FuzzerInjectionPoint(6);
class C4 {

    toString(a6, a7) {
FuzzerInjectionPoint(8);
        function f8() {
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }

    #d;

    #h;

    [v3] = F0;

}
FuzzerInjectionPoint(15);
try { new C4(); } catch (e) {}
FuzzerInjectionPoint(16);
const v10 = new C4();
FuzzerInjectionPoint(17);
new C4();
FuzzerInjectionPoint(18);
let v12 = 10;
FuzzerInjectionPoint(19);
v12--;
FuzzerInjectionPoint(20);
new Float64Array();
FuzzerInjectionPoint(21);
new Int32Array();
FuzzerInjectionPoint(22);
new Float32Array();
FuzzerInjectionPoint(23);
function f22() {
FuzzerInjectionPoint(24);
    try { Array(); } catch (e) {}
FuzzerInjectionPoint(25);
    const v26 = Array(122);
FuzzerInjectionPoint(26);
    try { v26.map(C4); } catch (e) {}
FuzzerInjectionPoint(27);
    let [v29,,v30] = v26.concat();
FuzzerInjectionPoint(28);
    v29 ?? v29;
FuzzerInjectionPoint(29);
    return v29;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
try { f22(v10); } catch (e) {}
FuzzerInjectionPoint(32);
f22 ?? f22;
FuzzerInjectionPoint(33);
const v34 = f22();
FuzzerInjectionPoint(34);
v34 ?? v34;
FuzzerInjectionPoint(35);
%OptimizeMaglevOnNextCall(f22);
FuzzerInjectionPoint(36);
f22();