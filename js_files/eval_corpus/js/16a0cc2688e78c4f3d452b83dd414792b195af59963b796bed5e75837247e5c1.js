
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [514748423,8,2,255,1215359430,53658];
FuzzerInjectionPoint(2);
const v4 = [1073741823,-9007199254740992,-6,9007199254740990,10,-57452,-4294967295,-4294967295,-1812474198];
FuzzerInjectionPoint(3);
try { v4.unshift(v3); } catch (e) {}
FuzzerInjectionPoint(4);
[-565527263,-2520,-1073741824,-15,536870889,-4096,2147483648,536870887];
FuzzerInjectionPoint(5);
try { Int16Array.bind(1); } catch (e) {}
FuzzerInjectionPoint(6);
function f10() {
FuzzerInjectionPoint(7);
    return 1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
for (let v11 = 0; v11 < 100; v11++) {
FuzzerInjectionPoint(10);
    f10();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new Int16Array(2205);
FuzzerInjectionPoint(13);
let v14 = 16;
FuzzerInjectionPoint(14);
v14 >> v14;
FuzzerInjectionPoint(15);
new Uint32Array(v14);
FuzzerInjectionPoint(16);
const v20 = new Uint32Array(0);
FuzzerInjectionPoint(17);
try { v20.reduceRight(v20); } catch (e) {}
FuzzerInjectionPoint(18);
class C24 {

}
FuzzerInjectionPoint(20);
function f25(a26, a27, a28) {
FuzzerInjectionPoint(21);
    a27 ?? a27;
FuzzerInjectionPoint(22);
    const v30 = a28 ?? a28;
FuzzerInjectionPoint(23);
    const v31 = { [2]: 268435456 };
FuzzerInjectionPoint(24);
    v31[2] = v31;
FuzzerInjectionPoint(25);
    const v32 = v31[2];
FuzzerInjectionPoint(26);
    v31.toString = f10;
FuzzerInjectionPoint(27);
    new Int16Array(257, 2205);
FuzzerInjectionPoint(28);
    v14 = 0;
FuzzerInjectionPoint(29);
    try { v30(0, a26, v31, a26, f10); } catch (e) {}
FuzzerInjectionPoint(30);
    v32 - v32;
FuzzerInjectionPoint(31);
    const v39 = !(!v31.isPrototypeOf());
FuzzerInjectionPoint(32);
    !v39;
FuzzerInjectionPoint(33);
    v39 && v39;
FuzzerInjectionPoint(34);
    function f42(a43, a44, a45) {
FuzzerInjectionPoint(35);
        15946 < undefined;
FuzzerInjectionPoint(36);
        return a43;
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    f42(f42, f42, f42);
FuzzerInjectionPoint(39);
    f42();
FuzzerInjectionPoint(40);
    %OptimizeFunctionOnNextCall(f42);
FuzzerInjectionPoint(41);
    f42();
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
try { f25(v14, v14, f25); } catch (e) {}
FuzzerInjectionPoint(44);
f25();
FuzzerInjectionPoint(45);
f25();
FuzzerInjectionPoint(46);
%OptimizeMaglevOnNextCall(f25);
FuzzerInjectionPoint(47);
f25();