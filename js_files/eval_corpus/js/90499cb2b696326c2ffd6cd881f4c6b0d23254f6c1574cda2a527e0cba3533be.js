
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v2 = [162419025,-5978,-4294967296];
FuzzerInjectionPoint(4);
[57916,-7591];
FuzzerInjectionPoint(5);
const v4 = [-6,536870889];
FuzzerInjectionPoint(6);
try { v4.concat(null); } catch (e) {}
FuzzerInjectionPoint(7);
class C9 {

    static #p(a11, a12, a13) {
FuzzerInjectionPoint(9);
        new WeakMap();
FuzzerInjectionPoint(10);
        return a11;
FuzzerInjectionPoint(11);
    }

    #n(a17, a18, a19, a20) {
FuzzerInjectionPoint(13);
        try { a18(v2); } catch (e) {}
FuzzerInjectionPoint(14);
        f0();
FuzzerInjectionPoint(15);
        %PrepareFunctionForOptimization(f0);
FuzzerInjectionPoint(16);
        f0();
FuzzerInjectionPoint(17);
        f0();
FuzzerInjectionPoint(18);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
        f0();
FuzzerInjectionPoint(20);
        return a20;
FuzzerInjectionPoint(21);
    }

}
FuzzerInjectionPoint(23);
try { C9.apply(null, C9); } catch (e) {}
FuzzerInjectionPoint(24);
const v27 = new C9();
FuzzerInjectionPoint(25);
const v28 = v27?.__defineSetter__;
FuzzerInjectionPoint(26);
try { new v28(C9, C9); } catch (e) {}
FuzzerInjectionPoint(27);
const v30 = new C9();
FuzzerInjectionPoint(28);
const v31 = v30?.constructor;
FuzzerInjectionPoint(29);
try { new v31(); } catch (e) {}
FuzzerInjectionPoint(30);
new C9();
FuzzerInjectionPoint(31);
const v34 = [-865879.4747004735];
FuzzerInjectionPoint(32);
try { v34.flat(); } catch (e) {}
FuzzerInjectionPoint(33);
new Uint32Array();
FuzzerInjectionPoint(34);
function f38() {
FuzzerInjectionPoint(35);
    const v39 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(36);
    const v40 = v39.at();
FuzzerInjectionPoint(37);
    v40 >= v40;
FuzzerInjectionPoint(38);
    for (let v42 = 0; v42 < 5; v42++) {
FuzzerInjectionPoint(39);
        v42 - v42;
FuzzerInjectionPoint(40);
        let v44 = v39[v42];
FuzzerInjectionPoint(41);
        v44++;
FuzzerInjectionPoint(42);
        [];
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
    const v49 = {

        ...v34,

        set b(a48) {
FuzzerInjectionPoint(47);
        },

    };
FuzzerInjectionPoint(49);
    v49[0] = v49;
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
f38();
FuzzerInjectionPoint(52);
f38();
FuzzerInjectionPoint(53);
%OptimizeMaglevOnNextCall(f38);
FuzzerInjectionPoint(54);
const v52 = f38();
FuzzerInjectionPoint(55);
v52 ?? v52;