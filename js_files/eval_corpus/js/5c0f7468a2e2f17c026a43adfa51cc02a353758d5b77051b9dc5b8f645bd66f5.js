
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static valueOf(a5) {
FuzzerInjectionPoint(3);
        const v10 = new SharedArrayBuffer(3, { maxByteLength: 87 });
FuzzerInjectionPoint(4);
        new Uint8Array(v10);
FuzzerInjectionPoint(5);
        return v10;
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
new C3();
FuzzerInjectionPoint(9);
new C3();
FuzzerInjectionPoint(10);
new C3();
FuzzerInjectionPoint(11);
3.104295211091623 >>> 3.104295211091623;
FuzzerInjectionPoint(12);
let v23;
FuzzerInjectionPoint(13);
try { v23 = Date.toISOString(); } catch (e) {}
FuzzerInjectionPoint(14);
v23 ?? v23;
FuzzerInjectionPoint(15);
[0.24554704157294638,0.6401294655663186,-5.0078912907408763e+306,-2.0,0.7761597438617374,1e-15,-1e-15,2.2250738585072014e-308,4.288225455764511];
FuzzerInjectionPoint(16);
[1000000000000.0,7.525143405679035,1.7976931348623157e+308,840901.3825506894];
FuzzerInjectionPoint(17);
-(-748.4647372563942);
FuzzerInjectionPoint(18);
~-748.4647372563942;
FuzzerInjectionPoint(19);
function f31() {
FuzzerInjectionPoint(20);
    const v32 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(21);
    try { v32.fill(C3); } catch (e) {}
FuzzerInjectionPoint(22);
    for (let v34 = 0; v34 < 5; v34++) {
FuzzerInjectionPoint(23);
        function f35() {
FuzzerInjectionPoint(24);
            for (let v36 = 0; v36 < 5; v36++) {
FuzzerInjectionPoint(25);
                function f37() {
FuzzerInjectionPoint(26);
                    const v38 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(27);
                    for (let v39 = 0; v39 < 5; v39++) {
FuzzerInjectionPoint(28);
                        v39++;
FuzzerInjectionPoint(29);
                        const v41 = v38[v39];
FuzzerInjectionPoint(30);
                        v41 | v41;
FuzzerInjectionPoint(31);
                        const v43 = v41 * v38;
FuzzerInjectionPoint(32);
                        v43 >>> v43;
FuzzerInjectionPoint(33);
                        v38 != v41;
FuzzerInjectionPoint(34);
                    }
FuzzerInjectionPoint(35);
                    return f37;
FuzzerInjectionPoint(36);
                }
FuzzerInjectionPoint(37);
                f37();
FuzzerInjectionPoint(38);
            }
FuzzerInjectionPoint(39);
        }
FuzzerInjectionPoint(40);
        f35();
FuzzerInjectionPoint(41);
        f35();
FuzzerInjectionPoint(42);
        %OptimizeMaglevOnNextCall(f35);
FuzzerInjectionPoint(43);
        f35();
FuzzerInjectionPoint(44);
        v34 >>> v34;
FuzzerInjectionPoint(45);
        function f52(a53, a54, a55, a56) {
FuzzerInjectionPoint(46);
        }
FuzzerInjectionPoint(47);
    }
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
f31();
FuzzerInjectionPoint(50);
f31();
FuzzerInjectionPoint(51);
%OptimizeMaglevOnNextCall(f31);
FuzzerInjectionPoint(52);
const v59 = f31();
FuzzerInjectionPoint(53);
v59 ?? v59;