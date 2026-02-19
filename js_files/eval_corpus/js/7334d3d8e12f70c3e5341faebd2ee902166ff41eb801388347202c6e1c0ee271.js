
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    e = 1.0;

    c;

}
FuzzerInjectionPoint(5);
new C2();
FuzzerInjectionPoint(6);
const v4 = {};
FuzzerInjectionPoint(7);
try { v4.findLast(); } catch (e) {}
FuzzerInjectionPoint(8);
[-1e-15,-3.0,-8.37498293239183e+307,-1.7976931348623157e+308,-2.0,-324994.27364436653,0.144552782336692,2.0];
FuzzerInjectionPoint(9);
[0.4034243548898796,0.33928603932961243];
FuzzerInjectionPoint(10);
function f8() {
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f8();
FuzzerInjectionPoint(13);
const v10 = [5.0];
FuzzerInjectionPoint(14);
try { v10.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(15);
const v12 = [-5.0,4.0,927042.7298020334,-641.8529929450318,-1000000.0];
FuzzerInjectionPoint(16);
try { v12.every(); } catch (e) {}
FuzzerInjectionPoint(17);
function f14(a15) {
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f14.length = f14;
FuzzerInjectionPoint(20);
function f18() {
FuzzerInjectionPoint(21);
    let v20 = 32;
FuzzerInjectionPoint(22);
    v20++;
FuzzerInjectionPoint(23);
    function f23(a24, a25, a26) {
FuzzerInjectionPoint(24);
        function f27(a28, a29, a30, a31) {
FuzzerInjectionPoint(25);
        }
FuzzerInjectionPoint(26);
        f27();
FuzzerInjectionPoint(27);
        return f8;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    f23.d = 8;
FuzzerInjectionPoint(30);
    f23.call(8);
FuzzerInjectionPoint(31);
    BigUint64Array.length;
FuzzerInjectionPoint(32);
    for (let i = 0; i < 25; i++) {
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    undefined - undefined;
FuzzerInjectionPoint(35);
    Int32Array.b = v20;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
f18();
FuzzerInjectionPoint(38);
f18();
FuzzerInjectionPoint(39);
%OptimizeMaglevOnNextCall(f18);
FuzzerInjectionPoint(40);
f18();