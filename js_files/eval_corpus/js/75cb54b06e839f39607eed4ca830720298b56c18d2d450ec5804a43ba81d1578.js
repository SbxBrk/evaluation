
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
1000 << 1000;
FuzzerInjectionPoint(2);
class C7 {

    static set h(a9) {
FuzzerInjectionPoint(4);
        let v10 = 0;
FuzzerInjectionPoint(5);
        while (v10 < 3) {
FuzzerInjectionPoint(6);
            const v13 = delete a9?.[3320917606];
FuzzerInjectionPoint(7);
            v13.e = this;
FuzzerInjectionPoint(8);
            let v14;
FuzzerInjectionPoint(9);
            try { v14 = v13(v13, v13, 4, 1000); } catch (e) {}
FuzzerInjectionPoint(10);
            const v15 = [v14,v14,this,v14,v14];
FuzzerInjectionPoint(11);
            [4096,v10,v15,[v13,v10,v15,-1907943809,4294967297]];
FuzzerInjectionPoint(12);
            v10++;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
C7.length;
FuzzerInjectionPoint(17);
new C7();
FuzzerInjectionPoint(18);
new C7();
FuzzerInjectionPoint(19);
const v22 = new C7();
FuzzerInjectionPoint(20);
function f23() {
FuzzerInjectionPoint(21);
    return v22;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const v25 = new Date();
FuzzerInjectionPoint(24);
try { ("a").small(); } catch (e) {}
FuzzerInjectionPoint(25);
function f30() {
FuzzerInjectionPoint(26);
    try { new Uint32Array(f23, 4, 4); } catch (e) {}
FuzzerInjectionPoint(27);
    try { Uint8Array.call(v25); } catch (e) {}
FuzzerInjectionPoint(28);
    const v35 = Uint8Array.bind(Uint8Array, Uint8Array);
FuzzerInjectionPoint(29);
    const v36 = v35?.apply;
FuzzerInjectionPoint(30);
    try { new v36(v35, Uint32Array); } catch (e) {}
FuzzerInjectionPoint(31);
    v35.name;
FuzzerInjectionPoint(32);
    -Uint32Array.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(33);
    return v35;
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
const v41 = f30();
FuzzerInjectionPoint(36);
try { v41(-1907943809, -1907943809); } catch (e) {}
FuzzerInjectionPoint(37);
%PrepareFunctionForOptimization(f30);
FuzzerInjectionPoint(38);
%OptimizeMaglevOnNextCall(f30);
FuzzerInjectionPoint(39);
f30();