
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = [f0,f0,f0,f0];
FuzzerInjectionPoint(5);
[v1];
FuzzerInjectionPoint(6);
[f0,f0,f0,f0,v1];
FuzzerInjectionPoint(7);
[Infinity];
FuzzerInjectionPoint(8);
function f5() {
FuzzerInjectionPoint(9);
    const v6 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(10);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(11);
        const v8 = v6[v7];
FuzzerInjectionPoint(12);
        const v9 = v8.reduce;
FuzzerInjectionPoint(13);
        try { v9(); } catch (e) {}
FuzzerInjectionPoint(14);
        v8 != v8;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    function f13(a14) {
FuzzerInjectionPoint(17);
        const v17 = {

            set b(a16) {
FuzzerInjectionPoint(19);
            },

        };
FuzzerInjectionPoint(21);
        return -4294967295;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    f13.caller = f13;
FuzzerInjectionPoint(24);
    const v18 = f13(f13);
FuzzerInjectionPoint(25);
    v18 ?? v18;
FuzzerInjectionPoint(26);
    return v18;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
const v20 = f5();
FuzzerInjectionPoint(29);
try { v20.toString(); } catch (e) {}
FuzzerInjectionPoint(30);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(31);
const v22 = [-5.977215111585292e+307,-2.46885890493375,-472.2172111612068,-858.7036797647096,0.0,677.2040850104672,2.1292634099566463,-2.0,1e-15];
FuzzerInjectionPoint(32);
const v24 = new WeakSet();
FuzzerInjectionPoint(33);
const v25 = v24.constructor;
FuzzerInjectionPoint(34);
new v25();
FuzzerInjectionPoint(35);
new Int32Array(127, v25);
FuzzerInjectionPoint(36);
const v32 = new Int16Array();
FuzzerInjectionPoint(37);
v32[1083];
FuzzerInjectionPoint(38);
new Uint16Array();
FuzzerInjectionPoint(39);
const v37 = `
FuzzerInjectionPoint(40);
    function F38(a40, a41, a42, a43) {
FuzzerInjectionPoint(41);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(42);
        try { this.__lookupGetter__(F38); } catch (e) {}
FuzzerInjectionPoint(43);
        try { a40.concat(); } catch (e) {}
FuzzerInjectionPoint(44);
        a43.length = a43;
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    function f46() {
FuzzerInjectionPoint(47);
        new F38(v37, F38, v37, f46);
FuzzerInjectionPoint(48);
        return f46;
FuzzerInjectionPoint(49);
    }
FuzzerInjectionPoint(50);
    const v48 = f46();
FuzzerInjectionPoint(51);
    f46();
FuzzerInjectionPoint(52);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(53);
    function f52(a53, a54) {
FuzzerInjectionPoint(54);
        a53 ?? a53;
FuzzerInjectionPoint(55);
        %OptimizeFunctionOnNextCall(v48);
FuzzerInjectionPoint(56);
        return v48();
FuzzerInjectionPoint(57);
    }
FuzzerInjectionPoint(58);
    class C57 extends Set {

    }
FuzzerInjectionPoint(60);
`;
FuzzerInjectionPoint(61);
const v59 = eval(v37);
FuzzerInjectionPoint(62);
try { v59(v22); } catch (e) {}