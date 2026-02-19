
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    return -65536;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f3.g = f3;
FuzzerInjectionPoint(5);
const v7 = /W5(a)\1/mugiy;
FuzzerInjectionPoint(6);
v7.dotAll;
FuzzerInjectionPoint(7);
const v9 = f3.constructor;
FuzzerInjectionPoint(8);
try { v9(-65536); } catch (e) {}
FuzzerInjectionPoint(9);
try { v9(v7, -65536); } catch (e) {}
FuzzerInjectionPoint(10);
function F16(a18, a19, a20) {
FuzzerInjectionPoint(11);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
for (let v21 = 0; v21 < 5; v21++) {
FuzzerInjectionPoint(14);
    ~v21;
FuzzerInjectionPoint(15);
    v21 - v21;
FuzzerInjectionPoint(16);
    const v24 = v21 != v21;
FuzzerInjectionPoint(17);
    v24 && v24;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
[-1.0];
FuzzerInjectionPoint(20);
[19398,19398];
FuzzerInjectionPoint(21);
[50860,-1.0];
FuzzerInjectionPoint(22);
4294967296 & 4294967296;
FuzzerInjectionPoint(23);
function f36(a37, a38, a39) {
FuzzerInjectionPoint(24);
    a37 ?? a37;
FuzzerInjectionPoint(25);
    a38 ?? a38;
FuzzerInjectionPoint(26);
    function f43() {
FuzzerInjectionPoint(27);
        const v44 = [-469902281,-4096,129,-1326,-39103];
FuzzerInjectionPoint(28);
        v44[5] = v44;
FuzzerInjectionPoint(29);
        for (let v45 = 0; v45 < 5; v45++) {
FuzzerInjectionPoint(30);
            v45 - v45;
FuzzerInjectionPoint(31);
            v45++;
FuzzerInjectionPoint(32);
            const v48 = v44[v45];
FuzzerInjectionPoint(33);
            v48 >>> v48;
FuzzerInjectionPoint(34);
            let v50 = v48 | v48;
FuzzerInjectionPoint(35);
            v50--;
FuzzerInjectionPoint(36);
            let v52 = v48 * v48;
FuzzerInjectionPoint(37);
            let v53 = v52++;
FuzzerInjectionPoint(38);
            v53++;
FuzzerInjectionPoint(39);
            let v55 = v53 & v53;
FuzzerInjectionPoint(40);
            v55--;
FuzzerInjectionPoint(41);
            ~(v48 || v48);
FuzzerInjectionPoint(42);
        }
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
    f43();
FuzzerInjectionPoint(45);
    Math.cosh(f36);
FuzzerInjectionPoint(46);
    return f36;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
f36.e = f36;
FuzzerInjectionPoint(49);
const v61 = f36();
FuzzerInjectionPoint(50);
const v62 = f36();
FuzzerInjectionPoint(51);
%OptimizeFunctionOnNextCall(v62);
FuzzerInjectionPoint(52);
const v64 = f36(v62, f36, v61)?.apply;
FuzzerInjectionPoint(53);
try { new v64(4294967296, -1.0); } catch (e) {}
FuzzerInjectionPoint(54);
gc();
FuzzerInjectionPoint(55);
function F68(a70, a71) {
FuzzerInjectionPoint(56);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
class C72 extends F68 {

}