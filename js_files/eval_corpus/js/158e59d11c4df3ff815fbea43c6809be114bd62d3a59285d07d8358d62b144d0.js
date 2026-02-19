
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { Int32Array(Int16Array, Int16Array, 1000); } catch (e) {}
FuzzerInjectionPoint(2);
const v7 = new Uint8ClampedArray();
FuzzerInjectionPoint(3);
try { v7.entries(); } catch (e) {}
FuzzerInjectionPoint(4);
const v10 = gc();
FuzzerInjectionPoint(5);
v10 ?? v10;
FuzzerInjectionPoint(6);
const v12 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(7);
for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(8);
    v13++;
FuzzerInjectionPoint(9);
    v13 != v13;
FuzzerInjectionPoint(10);
    [-9007199254740992,1000,0,9];
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new WeakSet();
FuzzerInjectionPoint(13);
function f21() {
FuzzerInjectionPoint(14);
    async function f27(a28, a29, a30) {
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f27(6, 1972, 6);
FuzzerInjectionPoint(17);
    new WeakSet();
FuzzerInjectionPoint(18);
    const v38 = {

        set a(a36) {
FuzzerInjectionPoint(20);
            try { ("oK").localeCompare(); } catch (e) {}
FuzzerInjectionPoint(21);
        },

    };
FuzzerInjectionPoint(23);
    let v40 = 9;
FuzzerInjectionPoint(24);
    v40 >>> v40;
FuzzerInjectionPoint(25);
    v40 <<= 1820;
FuzzerInjectionPoint(26);
    function f42(a43) {
FuzzerInjectionPoint(27);
        return a43;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    const t28 = /()7/dvsgi;
FuzzerInjectionPoint(30);
    t28[268435439] ??= -2028408876;
FuzzerInjectionPoint(31);
    function f46(a47) {
FuzzerInjectionPoint(32);
        const v48 = [65536,10000,-1073741824,591539858];
FuzzerInjectionPoint(33);
        v48.join(a47);
FuzzerInjectionPoint(34);
        let v50 = 1;
FuzzerInjectionPoint(35);
        v50--;
FuzzerInjectionPoint(36);
        v48.length = v50;
FuzzerInjectionPoint(37);
        return v50;
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    f46(f46);
FuzzerInjectionPoint(40);
    %OptimizeFunctionOnNextCall(f46);
FuzzerInjectionPoint(41);
    class C53 {

    }
FuzzerInjectionPoint(43);
    C53.d = C53;
FuzzerInjectionPoint(44);
    16 || [v12,v12,Map,v12,v12];
FuzzerInjectionPoint(45);
    const v61 = new Float32Array(170);
FuzzerInjectionPoint(46);
    v61.fill();
FuzzerInjectionPoint(47);
    Uint32Array.g = Uint32Array;
FuzzerInjectionPoint(48);
    const v63 = new Uint32Array(3127, f42, v40);
FuzzerInjectionPoint(49);
    return v63;
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
try { f21(); } catch (e) {}
FuzzerInjectionPoint(52);
const v65 = f21();
FuzzerInjectionPoint(53);
try { v65.filter(); } catch (e) {}
FuzzerInjectionPoint(54);
f21();
FuzzerInjectionPoint(55);
%OptimizeMaglevOnNextCall(f21);
FuzzerInjectionPoint(56);
f21();