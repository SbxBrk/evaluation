
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    let v4 = -4294967296;
FuzzerInjectionPoint(4);
    v4++;
FuzzerInjectionPoint(5);
    const v6 = `source${v4}isExtensible${eval}number`;
FuzzerInjectionPoint(6);
    const v8 = Math.acosh();
FuzzerInjectionPoint(7);
    function f10(a11, a12, a13) {
FuzzerInjectionPoint(8);
        try { new a12(this, a11, a13); } catch (e) {}
FuzzerInjectionPoint(9);
        a13 ?? a13;
FuzzerInjectionPoint(10);
        for (let v16 = 0; v16 < 5; v16++) {
FuzzerInjectionPoint(11);
            function f17(a18, a19, a20) {
FuzzerInjectionPoint(12);
                const v21 = typeof a19;
FuzzerInjectionPoint(13);
                try { v21.fontsize(a19); } catch (e) {}
FuzzerInjectionPoint(14);
                try { ("bigint").trimEnd(); } catch (e) {}
FuzzerInjectionPoint(15);
                const v25 = v21 === "bigint";
FuzzerInjectionPoint(16);
                const t15 = {};
FuzzerInjectionPoint(17);
                t15.e = v25;
FuzzerInjectionPoint(18);
                return a12;
FuzzerInjectionPoint(19);
            }
FuzzerInjectionPoint(20);
            f17(f17, f17);
FuzzerInjectionPoint(21);
            let v28;
FuzzerInjectionPoint(22);
            try { v28 = v6.repeat(v8); } catch (e) {}
FuzzerInjectionPoint(23);
            try { v28.substring(a12, a13); } catch (e) {}
FuzzerInjectionPoint(24);
        }
FuzzerInjectionPoint(25);
        function f30() {
FuzzerInjectionPoint(26);
            return eval;
FuzzerInjectionPoint(27);
        }
FuzzerInjectionPoint(28);
        f30.length = f30;
FuzzerInjectionPoint(29);
        return a12;
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    const v31 = f10(4, f10);
FuzzerInjectionPoint(32);
    v31.arguments = v31;
FuzzerInjectionPoint(33);
    this.a = 15;
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
const v32 = F0.toString(F0, F0);
FuzzerInjectionPoint(36);
const v33 = [-1000000.0,0.0,0.08230692259550998,-1000000.0,-2.220446049250313e-16,8.717998558827848,-1.7976931348623157e+308,552805.6098406077,-2.220446049250313e-16,-3.0];
FuzzerInjectionPoint(37);
JSON.stringify({ 1289516400: v33, ...v32 });
FuzzerInjectionPoint(38);