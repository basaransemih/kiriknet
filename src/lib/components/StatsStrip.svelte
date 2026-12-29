<script lang="ts">let {total,open,done,topSubject,topReason}=$props();</script>
<section aria-label="İstatistikler"><span>{total} toplam</span><span>{open} tekrar bekliyor</span><span>{done} öğrenildi</span><span>En çok: {topSubject} / {topReason}</span></section>
